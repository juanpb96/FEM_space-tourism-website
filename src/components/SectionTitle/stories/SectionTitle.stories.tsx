import type { Meta, StoryObj } from "@storybook/react-vite";

import { SectionTitle } from "../SectionTitle";

const meta = {
  title: "Components/SectionTitle",
  component: SectionTitle,
  argTypes: {
    size: {
      options: ["small", "medium"],
      control: "select",
    },
  },
  args: {
    children: "Douglas Hurley",
    size: "small",
  },
} satisfies Meta<typeof SectionTitle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Small: Story = {};

export const Medium: Story = {
  args: {
    children: "Moon",
    size: "medium",
  },
};
