import styles from "./styles/page-title.module.scss";

interface NumberedTitleProps {
  variant?: "numbered";
  /** Number of the page in the navigation, displayed before the title */
  number: "01" | "02" | "03";
  children: string;
}

interface IntroTitleProps {
  variant: "intro";
  /** Line displayed before the title, part of the same heading */
  lead: string;
  /** Text style of the lead line: `subheading` (Home) or `heading` (error page) */
  leadStyle?: "subheading" | "heading";
  children: string;
}

type PageTitleProps = NumberedTitleProps | IntroTitleProps;

// Title of the pages with a number in the navigation (e.g. "01 Pick your
// destination"). The number is decorative, so it isn't part of the heading name
const NumberedTitle = ({ number, children }: NumberedTitleProps) => (
  <h1 className={styles["numbered"]}>
    <span className={styles["number"]} aria-hidden="true">
      {number}
    </span>
    {children}
  </h1>
);

// Title of the introduction of a page (Home and error page): a lead line and a
// large text, read as a single heading (e.g. "So, you want to travel to Space")
const IntroTitle = ({
  lead,
  leadStyle = "subheading",
  children,
}: IntroTitleProps) => (
  <h1 className={styles["intro"]}>
    <span className={styles[`lead--${leadStyle}`]}>{lead}</span>{" "}
    <span className={styles["main"]}>{children}</span>
  </h1>
);

/**
 * Main title of a page (`h1`). It receives the focus after a route change (see
 * `useRouteChangeFocus`)
 */
export const PageTitle = (props: PageTitleProps) =>
  props.variant === "intro" ? (
    <IntroTitle {...props} />
  ) : (
    <NumberedTitle {...props} />
  );
