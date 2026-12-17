import { Description } from "../../components/Description/Description";
import { Button } from "../../components/Button/Button";
import { PageTitle } from "../../components/PageTitle/PageTitle";
import styles from "./styles/error-page.module.scss";
import { useScreenType } from "../../hooks/useScreenType";

export const ErrorPage = () => {
  const screenType = useScreenType();
  const isSmallScreen = screenType === "mobile" || screenType === "tablet";

  return (
    <main className={styles["wrapper"]}>
      <section className={styles["introduction"]}>
        <PageTitle variant="intro" lead="Lost in space?" leadStyle="heading">
          404
        </PageTitle>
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
