import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/**
 * Whether the focus should move to the new page. It doesn't on the initial
 * load (the browser keeps its default focus), on the redirect from "/" to
 * "/home", or when the path doesn't change (e.g. StrictMode running the
 * effect twice)
 */
export const shouldMoveFocus = (
  previousPathname: string | undefined,
  pathname: string
) =>
  previousPathname !== undefined &&
  previousPathname !== "/" &&
  previousPathname !== pathname;

/**
 * Moves the focus to the title (`h1`) of the new page after a route change,
 * so screen readers announce it and keyboard users continue from the new
 * content instead of the activated link. Falls back to `main` when the page
 * has no title
 */
export const useRouteChangeFocus = () => {
  const { pathname } = useLocation();
  const previousPathnameRef = useRef<string | undefined>(undefined);

  useEffect(() => {
    const previousPathname = previousPathnameRef.current;
    previousPathnameRef.current = pathname;

    if (!shouldMoveFocus(previousPathname, pathname)) {
      return;
    }

    const target =
      document.querySelector<HTMLElement>("main h1") ??
      document.querySelector<HTMLElement>("main");

    if (target) {
      // Focusable by script only, it stays out of the tab order
      target.tabIndex = -1;
      target.focus();
    }
  }, [pathname]);
};
