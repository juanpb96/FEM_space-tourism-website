import { Description } from "../../components/Description/Description";
import { Button } from "../../components/Button/Button";
import { PageTitle } from "../../components/PageTitle/PageTitle";
import styles from "./styles/home.module.scss";

export const Home = () => {
  return (
    <main className={styles["wrapper"]}>
      <section className={styles["introduction"]}>
        <PageTitle variant="intro" lead="So, you want to travel to">
          Space
        </PageTitle>
        <Description>
          Let’s face it; if you want to go to space, you might as well genuinely
          go to outer space and not hover kind of on the edge of it. Well sit
          back, and relax because we’ll give you a truly out of this world
          experience!
        </Description>
      </section>
      <Button navigateTo="/destination">Explore</Button>
    </main>
  );
};
