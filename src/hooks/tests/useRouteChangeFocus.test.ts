import { shouldMoveFocus } from "../useRouteChangeFocus";

describe("shouldMoveFocus", () => {
  it("should not move the focus on the initial load", () => {
    expect(shouldMoveFocus(undefined, "/crew")).toBe(false);
  });

  it("should not move the focus on the redirect from the root to Home", () => {
    expect(shouldMoveFocus("/", "/home")).toBe(false);
  });

  it("should not move the focus when the path doesn't change", () => {
    expect(shouldMoveFocus("/crew", "/crew")).toBe(false);
  });

  it("should move the focus after navigating to another page", () => {
    expect(shouldMoveFocus("/home", "/destination")).toBe(true);
    expect(shouldMoveFocus("/crew", "/not-found")).toBe(true);
  });
});
