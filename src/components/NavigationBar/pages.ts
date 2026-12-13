import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export const PAGES = ["Home", "Destination", "Crew", "Technology"];

const getPageIndex = (pathname: string) =>
  PAGES.map((page) => page.toLowerCase()).indexOf(
    pathname.slice(1).toLowerCase()
  );

export const useActivePageIndex = () => {
  const [activePageIndex, setActivePageIndex] = useState(-1);
  const { pathname } = useLocation();

  useEffect(() => {
    const newIndex = getPageIndex(pathname);

    if (newIndex >= 0) {
      setActivePageIndex(newIndex);
    }
  }, [pathname]);

  return [activePageIndex, setActivePageIndex] as const;
};
