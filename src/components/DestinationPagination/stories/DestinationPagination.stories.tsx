import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import { expect, fn, userEvent, within } from "storybook/test";

import { DestinationPagination } from "../DestinationPagination";

const meta: Meta<typeof DestinationPagination> = {
  title: "Components/DestinationPagination",
  component: DestinationPagination,
  args: {
    pages: ["Moon", "Mars", "Europa", "Titan"],
    // Not the first page, so the active state can only come from the props
    activePage: "Mars",
    setActivePage: fn(),
  },
  // The parent owns the active page (see the Destination page)
  render: function Render(args) {
    const [activePage, setActivePage] = useState(args.activePage);

    // Keep the `activePage` control working
    useEffect(() => {
      setActivePage(args.activePage);
    }, [args.activePage]);

    return (
      <DestinationPagination
        {...args}
        activePage={activePage}
        setActivePage={(page) => {
          args.setActivePage(page);
          setActivePage(page);
        }}
      />
    );
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const mars = canvas.getByRole("button", { name: /mars/i });
    const europa = canvas.getByRole("button", { name: /europa/i });

    await expect(mars).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(europa);

    await expect(args.setActivePage).toHaveBeenCalledWith("Europa");
    await expect(europa).toHaveAttribute("aria-pressed", "true");
    await expect(mars).toHaveAttribute("aria-pressed", "false");
  },
};

export default meta;
type Story = StoryObj<typeof DestinationPagination>;

export const Default: Story = {};
