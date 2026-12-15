import type { Meta, StoryObj } from "@storybook/react-vite";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { routes } from "../routes";

// The whole website in a memory router, to check the behavior shared by every
// page (e.g. the focus after a route change)
const meta = {
  title: "Routes/AppRouter",
  parameters: {
    layout: "fullscreen",
    // The pages already have their own snapshots
    chromatic: { disableSnapshot: true },
  },
  render: () => (
    <RouterProvider
      router={createMemoryRouter(routes, { initialEntries: ["/home"] })}
    />
  ),
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

// The focus stays on the page on the initial load, and moves to the title of
// the new page after navigating
export const FocusOnRouteChange: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const homeTitle = await canvas.findByRole("heading", { level: 1 });

    await expect(homeTitle).toHaveAccessibleName(
      "So, you want to travel to Space"
    );
    await expect(homeTitle).not.toHaveFocus();

    await userEvent.click(canvas.getByRole("link", { name: /crew/i }));

    const crewTitle = await canvas.findByRole("heading", {
      level: 1,
      name: /meet your crew/i,
    });
    await waitFor(() => expect(crewTitle).toHaveFocus());
    // Focusable by script only
    await expect(crewTitle).toHaveAttribute("tabindex", "-1");
  },
};
