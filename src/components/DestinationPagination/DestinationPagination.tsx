import { motion } from "framer-motion";
import styles from "./styles/destination-pagination.module.scss";

interface DestinationPaginationProps {
  pages: string[];
  /** The selected page, owned by the parent */
  activePage: string;
  setActivePage: (page: string) => void;
}

export const DestinationPagination = ({
  pages,
  activePage,
  setActivePage,
}: DestinationPaginationProps) => {
  return (
    <div
      role="group"
      aria-label="Choose your destination"
      className={styles["pagination"]}
    >
      {pages.map((page) => {
        const isActive = activePage === page;
        const activeClass = isActive ? styles["active"] : "";
        const buttonClass = `${styles["destination"]} ${activeClass}`;

        return (
          <button
            type="button"
            className={buttonClass}
            key={page}
            onClick={() => setActivePage(page)}
            aria-pressed={isActive}
          >
            {page}
            {/* A layout animation moves the bar between options, even when they wrap into several rows */}
            {isActive && (
              <motion.span
                layoutId="destination-bar"
                className={styles["bar"]}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};
