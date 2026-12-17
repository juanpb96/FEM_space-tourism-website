import styles from "./styles/section-title.module.scss";

interface SectionTitleProps {
  size: "small" | "medium";
  children: string;
}

/**
 * Title (`h2`) of the item displayed in a page section, e.g. the current
 * destination, crew member or technology
 */
export const SectionTitle = ({ size, children }: SectionTitleProps) => {
  return <h2 className={styles[`section-title--${size}`]}>{children}</h2>;
};
