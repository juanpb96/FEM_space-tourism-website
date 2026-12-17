import type { Meta, StoryObj } from "@storybook/react-vite";

import { TechnologyPagination } from "../TechnologyPagination";
import {
  mobileGlobals,
  mobileParameters,
  tabletGlobals,
  tabletParameters,
} from "../../../../../components/constants/stories-viewports";
import { Technology } from "../../../../../services/types";
import { useState } from "react";

// TODO: Start - Check if the code needed for the renderFn can be moved to a separate file - Issue #142
const defaultData = {
  images: {
    portrait: { avif: "", jpg: "" },
    landscape: { avif: "", jpg: "" },
  },
  description: "",
};

const technologies: Technology[] = [
  { name: "Launch vehicle", ...defaultData },
  { name: "Spaceport", ...defaultData },
  { name: "Space capsule", ...defaultData },
];

const renderFn = () => {
  const [selectedTechnology, setSelectedTechnology] = useState(
    technologies[1].name
  );

  const onClick = (name: string) => setSelectedTechnology(name);
  return (
    <TechnologyPagination
      technologies={technologies}
      selectedTechnologyName={selectedTechnology}
      onClick={onClick}
    />
  );
};
// TODO: End - Check if the code needed for the renderFn can be moved to a separate file - Issue #142

const meta: Meta<typeof TechnologyPagination> = {
  title: "Technology/Components/TechnologyPagination",
  component: TechnologyPagination,
  parameters: {
    layout: "fullscreen",
  },
  render: renderFn,
};

export default meta;
type Story = StoryObj<typeof TechnologyPagination>;

export const TechnologyPaginationOnMobile: Story = {
  globals: mobileGlobals,
  parameters: mobileParameters,
};

export const TechnologyPaginationOnTablet: Story = {
  globals: tabletGlobals,
  parameters: tabletParameters,
};

export const Default: Story = {};
