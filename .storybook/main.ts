import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  // Essentials (actions, backgrounds, controls, viewport...) and interactions
  // are part of Storybook core since v9
  addons: [
    "@storybook/addon-links",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  async viteFinal(config) {
    // Emit the preview CSS/JS at the root of `storybook-static` (same as the app
    // build, see `assetsDir` in vite.config.ts). The page backgrounds use
    // `url(./assets/...)`, which is resolved relative to the CSS file and must
    // point to `public/assets` (served at the root). Otherwise Chromatic
    // requests `/assets/assets/...` and the backgrounds are missing - Issue #69
    config.build = { ...config.build, assetsDir: "" };
    return config;
  },
};
export default config;
