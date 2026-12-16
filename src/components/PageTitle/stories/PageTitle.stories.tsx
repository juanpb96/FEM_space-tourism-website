import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { PageTitle } from "../PageTitle";

const meta = {
  title: "Components/PageTitle",
  component: PageTitle,
} satisfies Meta<typeof PageTitle>;

export default meta;
type Story = StoryObj<typeof PageTitle>;

// Destination, Crew and Technology. The number isn't part of the heading name
export const Numbered: Story = {
  args: {
    number: "01",
    children: "Pick your destination",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByRole("heading", { level: 1 })
    ).toHaveAccessibleName("Pick your destination");
  },
};

// Home. Both lines are a single heading
export const Intro: Story = {
  args: {
    variant: "intro",
    lead: "So, you want to travel to",
    children: "Space",
  },
  parameters: {
    layout: "centered",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByRole("heading", { level: 1 })
    ).toHaveAccessibleName("So, you want to travel to Space");
  },
};

// Error page, with the lead in the heading style
export const IntroWithHeadingLead: Story = {
  args: {
    variant: "intro",
    lead: "Lost in space?",
    leadStyle: "heading",
    children: "404",
  },
  parameters: {
    layout: "centered",
  },
};
