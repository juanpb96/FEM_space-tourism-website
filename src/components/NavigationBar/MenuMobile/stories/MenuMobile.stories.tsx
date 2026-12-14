import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";

import { MenuMobile } from "../MenuMobile";
import { withRouter } from "../../../helpers/stories/withRouter";
import {
  chromaticViewport,
  defaultViewport,
} from "../../../constants/stories-viewports";

const meta = {
  title: "Components/NavigationBar/Mobile/MenuMobile",
  component: MenuMobile,
  decorators: [
    // Same spacing the menu button has inside the Header on mobile
    (Story) => (
      <div style={{ padding: "24px" }}>
        <Story />
      </div>
    ),
    withRouter,
  ],
  tags: ["autodocs"],
  globals: {
    viewport: { value: defaultViewport.mobile, isRotated: false },
  },
  parameters: {
    layout: "fullscreen",
    chromatic: {
      viewports: [chromaticViewport.mobile],
    },
  },
  args: {
    isOpen: false,
    // Replaced by the render function, which toggles its own `isOpen` state
    onToggle: fn(),
  },
  // Local state instead of `useArgs`: updating the args re-renders the story
  // and emits a late `storyFinished` event, which made the test runner resolve
  // the next story in this file before its play function ended
  render: function Render(args) {
    const [isOpen, setIsOpen] = useState(args.isOpen);
    const onToggle = () => setIsOpen((value) => !value);

    // Keep the `isOpen` control working
    useEffect(() => {
      setIsOpen(args.isOpen);
    }, [args.isOpen]);

    return <MenuMobile {...args} isOpen={isOpen} onToggle={onToggle} />;
  },
} satisfies Meta<typeof MenuMobile>;

export default meta;
type Story = StoryObj<typeof meta>;

// Open and close the menu with the button to see how it behaves. The play
// function closes the menu at the end, so the story is left in its initial state
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.queryByRole("link")).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: /open menu/i }));
    await expect(
      await canvas.findByRole("link", { name: /crew/i })
    ).toBeInTheDocument();

    await userEvent.click(canvas.getByRole("button", { name: /close menu/i }));
    await expect(
      await canvas.findByRole("button", { name: /open menu/i })
    ).toHaveAttribute("aria-expanded", "false");
    // The links stay in the document until the exit animation ends. Waiting
    // for it avoids snapshots of the menu half closed
    await waitFor(
      () => expect(canvas.queryAllByRole("link")).toHaveLength(0),
      { timeout: 2000 }
    );
  },
};

// Close the menu with `Escape`: the focus goes back to the menu button and the
// links can't be reached with the keyboard while they slide away
export const CloseWithEscape: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole("button", { name: /open menu/i }));
    const firstLink = await canvas.findByRole("link", { name: /home/i });
    await waitFor(() => expect(firstLink).toHaveFocus());

    await userEvent.keyboard("{Escape}");
    const menuButton = await canvas.findByRole("button", {
      name: /open menu/i,
    });
    await waitFor(() => expect(menuButton).toHaveFocus());

    // The links are still in the document during the exit animation
    await expect(firstLink).toBeInTheDocument();
    await expect(canvas.getByRole("list")).toHaveAttribute("inert");
    // The links come before the button, so Shift + Tab would reach them
    await userEvent.tab({ shift: true });
    await expect(document.activeElement?.closest("a")).toBeNull();

    await waitFor(
      () => expect(canvas.queryAllByRole("link")).toHaveLength(0),
      { timeout: 2000 }
    );
  },
};
