import { Description } from "../../components/Description/Description";
import { Button } from "../../components/Button/Button";
import { Heading } from "../../components/Heading/Heading";
import styles from "./styles/error-page.module.scss";
import { useScreenType } from "../../hooks/useScreenType";

export const ErrorPage = () => {
  const screenType = useScreenType();
  const isSmallScreen = screenType === "mobile" || screenType === "tablet";

  return (
    <main className={styles["wrapper"]}>
      <section className={styles["introduction"]}>
        <h1 className={styles["title"]}>
          <Heading as="span" variant="small" text="LOST IN SPACE?" />{" "}
          <Heading as="span" text="404" variant="large" />
        </h1>
        <Description>
          Houston, we have a missing page! It appears to be currently out of
          reach. We're working to restore contact, don't panic! You can return
          home or explore other pages via the menu.
        </Description>
      </section>
      <Button navigateTo="/home" variant={isSmallScreen ? "pill" : "circle"}>
        Back Home
      </Button>
    </main>
  );
};
