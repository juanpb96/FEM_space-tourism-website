import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useIsPresent,
  type HTMLMotionProps,
} from "framer-motion";
import { optionsVariants } from "./animations/menu.variants";
import styles from "./styles/menu-mobile.module.scss";
import { MenuButton } from "./MenuButton";
import { PAGES, useActivePageIndex } from "../pages";

// While `AnimatePresence` plays the exit animation, the exiting element keeps
// the props of its last render (with the menu open). `useIsPresent` tells when
// it is leaving, so its links stop being focusable while they slide away
const MenuOptions = (props: HTMLMotionProps<"ol">) => {
  const isPresent = useIsPresent();

  return <motion.ol {...props} inert={!isPresent} />;
};

interface MenuMobileProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const MenuMobile = ({ isOpen, onToggle }: MenuMobileProps) => {
  const [activeMenuOptionIndex, setActiveMenuOptionIndex] =
    useActivePageIndex();
  const olRef = useRef<HTMLOListElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const activeElement = document.activeElement as HTMLElement | null;
  const interactiveElementsRef = useRef<
    (HTMLAnchorElement | HTMLButtonElement | null)[]
  >([]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    }

    return () => {
      activeElement?.focus();
      document.body.style.overflow = "revert";
      document.documentElement.style.overflow = "revert";
    };
  }, [isOpen, activeElement]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (isOpen && event.key === "Escape") {
        onToggle();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onToggle]);

  // Preferred way compared to onAnimationComplete since it ensures the focus is set during the animation
  useEffect(() => {
    let timeoutId: NodeJS.Timeout | undefined;

    if (isOpen) {
      timeoutId = setTimeout(() => {
        interactiveElementsRef.current[0]?.focus();
      }, 100);
    }

    return () => {
      clearTimeout(timeoutId);
    };
  }, [isOpen]);

  useEffect(() => {
    let focusCloseButton = true;
    let focusFirstLink = false;

    if (!interactiveElementsRef.current.includes(buttonRef.current)) {
      interactiveElementsRef.current.push(buttonRef.current);
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (!isOpen) {
        return;
      }

      if (document.activeElement === interactiveElementsRef.current[0]) {
        focusCloseButton = true;
      }

      if (
        document.activeElement ===
        interactiveElementsRef.current[
          interactiveElementsRef.current.length - 1
        ]
      ) {
        focusFirstLink = true;
      }

      if (event.key === "Tab") {
        if (event.shiftKey) {
          focusFirstLink = false;
          if (focusCloseButton) {
            event.preventDefault();
            buttonRef.current?.focus();
            focusCloseButton = false;
          } else if (
            document.activeElement === interactiveElementsRef.current[1]
          ) {
            focusCloseButton = true;
          }
        } else {
          focusCloseButton = false;
          if (focusFirstLink) {
            event.preventDefault();
            interactiveElementsRef.current[0]?.focus();
            focusFirstLink = false;
          } else if (
            document.activeElement ===
            interactiveElementsRef.current[
              interactiveElementsRef.current.length - 2
            ]
          ) {
            focusFirstLink = true;
          }
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const onLinkClick = (index: number) => {
    setActiveMenuOptionIndex(index);
    onToggle();
  };

  return (
    <nav
      className={styles["menu"]}
      role="navigation"
      aria-label="Main Navigation"
    >
      {isOpen && (
        <div
          className={styles.backdrop}
          onClick={onToggle}
          aria-hidden="true"
        />
      )}
      <AnimatePresence>
        {isOpen && (
          <MenuOptions
            ref={olRef}
            initial="closed"
            animate="open"
            exit="closed"
            variants={optionsVariants}
          >
            {PAGES.map((page, index) => (
              <li key={page}>
                <NavLink
                  to={`/${page}`}
                  ref={(el) => {
                    interactiveElementsRef.current[index] = el;
                  }}
                  onClick={() => onLinkClick(index)}
                >
                  <span className={styles["counter"]}>0{index}</span>
                  {page}
                </NavLink>
                {activeMenuOptionIndex === index && (
                  <div className={styles["bar"]} />
                )}
              </li>
            ))}
          </MenuOptions>
        )}
      </AnimatePresence>

      <MenuButton ref={buttonRef} isOpen={isOpen} onToggle={onToggle} />
    </nav>
  );
};
