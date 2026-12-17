import { DataCache, REVALIDATION_INTERVAL } from "../cache";
import { getPageAdapter } from "../getPageAdapter";
import { Technology } from "../types";

jest.mock("../getPageAdapter");

const mockedGetPageAdapter = getPageAdapter as jest.MockedFunction<
  typeof getPageAdapter
>;

const apiData: Technology[] = [
  {
    name: "Launch vehicle",
    images: {
      portrait: { avif: "portrait.avif", jpg: "portrait.jpg" },
      landscape: { avif: "landscape.avif", jpg: "landscape.jpg" },
    },
    description: "From the API",
  },
];

// The cache is a singleton, so the tests share its state and run in order
describe("DataCache request status", () => {
  const cache = DataCache.getInstance();

  beforeAll(() => {
    // Control `Date.now()` to check when the data is considered stale
    jest.useFakeTimers();
    jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  it("should be idle before requesting the API", () => {
    expect(cache.getPageDataState("crew")).toEqual({ status: "idle" });
  });

  it("should keep the fallback data and report an error when the request fails", async () => {
    const fallbackData = cache.getPageData("technology");
    mockedGetPageAdapter.mockReturnValue(() =>
      Promise.reject(new Error("Network error"))
    );
    const listener = jest.fn();
    cache.subscribe(listener);

    const request = cache.updatePageDataFromApi("technology");
    expect(cache.getPageDataState("technology").status).toBe("loading");
    expect(cache.getPageDataState("technology").requestedAt).toEqual(
      expect.any(Number)
    );

    await request;

    expect(cache.getPageDataState("technology")).toEqual({ status: "error" });
    expect(cache.getPageData("technology")).toBe(fallbackData);
    // loading + error
    expect(listener).toHaveBeenCalledTimes(2);
    cache.unsubscribe(listener);
  });

  it("should keep the fallback data when the API returns no data", async () => {
    const fallbackData = cache.getPageData("technology");
    mockedGetPageAdapter.mockReturnValue(() => Promise.resolve([]));

    await cache.updatePageDataFromApi("technology");

    expect(cache.getPageDataState("technology")).toEqual({ status: "error" });
    expect(cache.getPageData("technology")).toBe(fallbackData);
  });

  it("should retry after an error and store the API data", async () => {
    mockedGetPageAdapter.mockReturnValue(() => Promise.resolve(apiData));

    await cache.updatePageDataFromApi("technology");

    expect(cache.getPageDataState("technology")).toEqual({ status: "success" });
    expect(cache.getPageData("technology")).toBe(apiData);
  });

  it("should not request the API again while the data is fresh", async () => {
    mockedGetPageAdapter.mockClear();
    jest.advanceTimersByTime(REVALIDATION_INTERVAL - 1);

    await cache.updatePageDataFromApi("technology");

    expect(mockedGetPageAdapter).not.toHaveBeenCalled();
    expect(cache.getPageDataState("technology")).toEqual({ status: "success" });
  });

  it("should request the API again once the data is stale", async () => {
    const newApiData = [{ ...apiData[0], description: "Revalidated" }];
    mockedGetPageAdapter.mockClear();
    mockedGetPageAdapter.mockReturnValue(() => Promise.resolve(newApiData));
    jest.advanceTimersByTime(1);

    const request = cache.updatePageDataFromApi("technology");
    // The previous API data is displayed while revalidating
    expect(cache.getPageDataState("technology").status).toBe("loading");
    expect(cache.getPageData("technology")).toBe(apiData);
    await request;

    expect(mockedGetPageAdapter).toHaveBeenCalledTimes(1);
    expect(cache.getPageData("technology")).toBe(newApiData);
  });

  it("should not start a second request while one is in flight", async () => {
    let resolveRequest: (data: Technology[]) => void = () => {};
    mockedGetPageAdapter.mockClear();
    mockedGetPageAdapter.mockReturnValue(
      () =>
        new Promise((resolve) => {
          resolveRequest = resolve;
        })
    );

    const firstRequest = cache.updatePageDataFromApi("crew");
    const secondRequest = cache.updatePageDataFromApi("crew");
    resolveRequest([]);
    await Promise.all([firstRequest, secondRequest]);

    expect(mockedGetPageAdapter).toHaveBeenCalledTimes(1);
  });

  it("should track the freshness of each page independently", async () => {
    mockedGetPageAdapter.mockReturnValue(() => Promise.resolve(apiData));
    // Technology was loaded in the previous tests; load Destinations later
    jest.advanceTimersByTime(REVALIDATION_INTERVAL - 1);
    await cache.updatePageDataFromApi("destinations");
    mockedGetPageAdapter.mockClear();

    // Technology is stale, Destinations is still fresh
    jest.advanceTimersByTime(1);
    await cache.updatePageDataFromApi("destinations");
    expect(mockedGetPageAdapter).not.toHaveBeenCalled();

    await cache.updatePageDataFromApi("technology");
    expect(mockedGetPageAdapter).toHaveBeenCalledTimes(1);
  });
});
