import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import styles from "./styles/menu.module.scss";
import { PAGES, useActivePageIndex } from "./pages";

export const Menu = () => {
  const [activeMenuOptionIndex, setActiveMenuOptionIndex] =
    useActivePageIndex();

  const onLinkClick = (index: number) => {
    setActiveMenuOptionIndex(index);
  };

  return (
    <nav className={styles["menu"]}>
      <ol>
        {PAGES.map((page, index) => (
          <li key={page}>
            <NavLink
              to={`/${page.toLowerCase()}`}
              onClick={() => onLinkClick(index)}
            >
              <span className={styles["counter"]}>0{index}</span>
              {page}
            </NavLink>
            {activeMenuOptionIndex === index && (
              <motion.div layoutId="location-bar" className={styles["bar"]} />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};
