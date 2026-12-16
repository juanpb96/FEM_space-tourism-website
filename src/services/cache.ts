import jsonData from "./data.json";
import { Pages, SpaceTourismData } from "./types";
import { getPageAdapter } from "./getPageAdapter";

/**
 * Status of the request that replaces the fallback data (data.json) with the
 * data from the API:
 * - `idle`: no request has been made yet (the fallback data is displayed)
 * - `loading`: waiting for the API (the current data is displayed)
 * - `success`: the API data is displayed
 * - `error`: the request failed (the current data is displayed)
 *
 * The current data is the fallback data, or the last API data when a page is
 * revalidated
 */
export type PageDataStatus = "idle" | "loading" | "success" | "error";

export interface PageDataState {
  status: PageDataStatus;
  /** Timestamp (ms) of the last request, used to detect slow requests */
  requestedAt?: number;
}

// Fallback data, displayed until the API data replaces it
const fallbackData: SpaceTourismData = jsonData;

/** Time the API data of a page is considered fresh */
export const REVALIDATION_INTERVAL = 15 * 60 * 1000; // 15 minutes

export class DataCache {
  private static readonly instance: DataCache = new DataCache();
  private readonly cache: Map<Pages, SpaceTourismData[Pages]> = new Map();
  private readonly pageDataUpdates: Map<Pages, PageDataState> = new Map();
  /** Time (ms) each page was last loaded from the API */
  private readonly loadedAt: Map<Pages, number> = new Map();
  private listeners: (() => void)[] = [];

  private constructor() {
    this.initializeCacheFromJSON();
    this.initializePageDataUpdates();
  }

  public static getInstance(): DataCache {
    return DataCache.instance;
  }

  private initializeCacheFromJSON(): void {
    for (const [key, value] of Object.entries(fallbackData)) {
      this.cache.set(key as Pages, value);
    }
  }

  private initializePageDataUpdates(): void {
    for (const key of Object.keys(fallbackData)) {
      this.pageDataUpdates.set(key as Pages, { status: "idle" });
    }
  }

  /**
   * A request is not needed while another one is in flight, or when the API
   * data was loaded less than `REVALIDATION_INTERVAL` ago. Otherwise (never
   * loaded, failed or stale data), the page is requested again
   */
  private shouldRequestPageData(name: Pages): boolean {
    const { status } = this.getPageDataState(name);

    if (status === "loading") {
      return false;
    }

    const loadedAt = this.loadedAt.get(name);

    return (
      status !== "success" ||
      loadedAt === undefined ||
      Date.now() - loadedAt >= REVALIDATION_INTERVAL
    );
  }

  public getPageData<T extends Pages>(name: T): SpaceTourismData[T] {
    // The cache is initialized with the fallback data of every page, and only
    // non-empty API data replaces it (see `updatePageDataFromApi`)
    return (this.cache.get(name) ?? fallbackData[name]) as SpaceTourismData[T];
  }

  public getPageDataState(name: Pages): PageDataState {
    return this.pageDataUpdates.get(name) ?? { status: "idle" };
  }

  public async updatePageDataFromApi<T extends Pages>(
    name: Pages
  ): Promise<void> {
    if (!this.shouldRequestPageData(name)) {
      return;
    }

    try {
      this.pageDataUpdates.set(name, {
        status: "loading",
        requestedAt: Date.now(),
      });
      this.notifyListeners();

      const getPageData = getPageAdapter<SpaceTourismData[T]>(name);
      const data: SpaceTourismData[T] = await getPageData();

      // Keep the fallback data instead of displaying an empty page
      if (!Array.isArray(data) || data.length === 0) {
        throw new Error(`The API returned no data for ${name}`);
      }

      this.cache.set(name, data);
      this.loadedAt.set(name, Date.now());
      this.pageDataUpdates.set(name, { status: "success" });
      this.notifyListeners();
    } catch (error) {
      if (error instanceof Error) {
        console.error(error.message);
      }

      // The current data stays in the cache. A new call (e.g. the user
      // visiting the page again) will retry the request
      this.pageDataUpdates.set(name, { status: "error" });
      this.notifyListeners();
    }
  }

  public subscribe(listener: () => void): void {
    this.listeners.push(listener);
  }

  public unsubscribe(listener: () => void): void {
    this.listeners = this.listeners.filter((item) => item !== listener);
  }

  private notifyListeners(): void {
    this.listeners.forEach((listener) => listener());
  }
}
