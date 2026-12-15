import { Description } from "../../components/Description/Description";
import { Button } from "../../components/Button/Button";
import { Heading } from "../../components/Heading/Heading";
import { Subtitle } from "../../components/Subtitle/Subtitle";
import styles from "./styles/home.module.scss";

export const Home = () => {
  return (
    <main className={styles["wrapper"]}>
      <section className={styles["introduction"]}>
        {/* Both texts form the page title: "So, you want to travel to Space" */}
        <h1 className={styles["title"]}>
          <Subtitle as="span" title="So, you want to travel to" />{" "}
          <Heading as="span" text="Space" variant="large" />
        </h1>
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
