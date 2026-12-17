import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor } from 'storybook/test';

import { Technology } from '../Technology';
import { mobileGlobals, mobileParameters, tabletGlobals, tabletParameters } from '../../../components/constants/stories-viewports';

const meta: Meta<typeof Technology> = {
  title: 'Pages/Technology',
  component: Technology,
  parameters: {
    layout: 'fullscreen'
  },
  // Every viewport loads the `avif` photo, and falls back to the `jpg` one when
  // the browser doesn't support `avif`
  play: async ({ canvasElement }) => {
    const photo = canvasElement.querySelector('picture img') as HTMLImageElement;
    const avifSources = canvasElement.querySelectorAll<HTMLSourceElement>(
      'picture source[type="image/avif"]'
    );

    await expect(avifSources).toHaveLength(2);
    await expect(photo.getAttribute('src')).toMatch(/\.jpg$/);
    await waitFor(() => expect(photo.currentSrc).toMatch(/\.avif$/));

    // An unknown type simulates a browser without `avif` support
    avifSources.forEach((source) => (source.type = 'image/x-unsupported'));

    await waitFor(() => expect(photo.currentSrc).toMatch(/\.jpg$/));
  }
};

export default meta;
type Story = StoryObj<typeof Technology>;

export const TechnologyOnMobile: Story = {
  globals: mobileGlobals,
  parameters: mobileParameters
};

export const TechnologyOnTablet: Story = {
  globals: tabletGlobals,
  parameters: tabletParameters
};

export const Default: Story = {};