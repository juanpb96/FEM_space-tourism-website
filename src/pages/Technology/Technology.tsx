import { AnimatePresence, motion } from "framer-motion";
import { Description } from "../../components/Description/Description";
import { SectionTitle } from "../../components/SectionTitle/SectionTitle";
import { PageTitle } from "../../components/PageTitle/PageTitle";
import { usePageData } from "../../hooks/usePageData";
import { DataStatusBadge } from "../../components/DataStatusBadge/DataStatusBadge";
import { useTabDirection } from "../../hooks/useTabDirection";
import {
  imageVariants,
  textVariants,
} from "../../animations/tab-transition.variants";
import { TechnologyPagination } from "./components/TechnologyPagination";
import styles from "./styles/technology.module.scss";

export const Technology = () => {
  const {
    pageData: technologies,
    currentTab: currentTechnology,
    onPaginationClick,
    dataState,
    retry,
  } = usePageData("technology");
  const { direction, onTabChange } = useTabDirection(
    technologies,
    currentTechnology?.name,
    onPaginationClick
  );

  // TODO: Add a loading screen instead of returning nothing - Issue #151
  if (!currentTechnology) {
    return <></>;
  }

  const { portrait, landscape } = currentTechnology.images;

  return (
    <main className={styles["wrapper"]}>
      <PageTitle number="03">Space Launch 101</PageTitle>

      <div className={styles["content"]}>
        {/* `mode="wait"` lets the current technology leave before the next one enters */}
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.picture
            key={currentTechnology.name}
            custom={direction}
            variants={imageVariants}
            initial="enter"
            animate="center"
            exit="exit"
          >
            {/* The browser picks the first matching source, so each orientation
                lists `avif` before its `jpg`. The `img` is the fallback for
                browsers without `avif` support */}
            <source
              media="(min-width: 81.25rem)"
              srcSet={portrait.avif}
              type="image/avif"
            />
            <source media="(min-width: 81.25rem)" srcSet={portrait.jpg} />
            <source srcSet={landscape.avif} type="image/avif" />
            <img
              className={styles["photo"]}
              src={landscape.jpg}
              alt=""
            />
          </motion.picture>
        </AnimatePresence>

        <article>
          <div className={styles["pagination"]}>
            <TechnologyPagination
              technologies={technologies}
              selectedTechnologyName={currentTechnology.name}
              onClick={onTabChange}
            />
          </div>

          <section aria-live="polite">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={currentTechnology.name}
                custom={direction}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                <p className={styles["terminology"]}>THE TERMINOLOGY…</p>

                <SectionTitle size="small">{currentTechnology.name}</SectionTitle>

                <div className={styles["description-wrapper"]}>
                  <Description>{currentTechnology.description}</Description>
                </div>
              </motion.div>
            </AnimatePresence>
          </section>
        </article>
      </div>
      <DataStatusBadge dataState={dataState} onRetry={retry} />
    </main>
  );
};
