import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { IconInput, type IconOption } from '@invana/forms';

/** A few of a type icon set, each a Lucide outline as one path; the app passes its own. */
const ICONS: IconOption[] = [
  { name: 'plane', path: 'M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z' },
  { name: 'flag', path: 'M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528' },
  { name: 'globe', path: 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20' },
  { name: 'building-2', path: 'M10 12h4M10 8h4M14 21v-3a2 2 0 0 0-4 0v3M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16' },
  { name: 'newspaper', path: 'M15 18h-5M18 14h-8M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2M11 6h6a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1z' },
  { name: 'megaphone', path: 'M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14M8 6v8' },
  { name: 'briefcase', path: 'M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16M4 6h16a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2z' },
  { name: 'route', path: 'M3 19a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15M15 5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0' },
  { name: 'user', path: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M8 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0' },
  { name: 'message-square', path: 'M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z' },
  { name: 'hash', path: 'M4 9L20 9M4 15L20 15M10 3L8 21M16 3L14 21' },
  { name: 'handshake', path: 'm11 17 2 2a1 1 0 1 0 3-3m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4m21 3 1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8' },
  { name: 'badge-dollar-sign', path: 'M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76ZM16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 18V6' },
  { name: 'heart-pulse', path: 'M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27' },
];
const HEXAGON: IconOption = { name: 'hexagon', path: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z' };

interface Args {
  value?: string;
  defaultOpen?: boolean;
  onChange: (value: string | undefined) => void;
}

const meta = {
  title: 'Forms/Manual/IconInput',
  parameters: { layout: 'padded' },
  args: { onChange: fn() },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

function Picker({ value: start, defaultOpen, onChange }: Args) {
  const [value, setValue] = React.useState(start);
  return (
    <IconInput
      icons={ICONS}
      fallback={HEXAGON}
      clearLabel="Use the hexagon"
      label="Icon of airport"
      searchPlaceholder="Find an icon: place, person, money…"
      value={value}
      defaultOpen={defaultOpen}
      onChange={(next) => {
        setValue(next);
        onChange(next);
      }}
    />
  );
}

/** Nothing picked: the trigger draws the fallback (the hexagon). */
export const Unset: Story = { render: (args) => <Picker {...args} /> };

/** An icon picked: the trigger draws it. */
export const Picked: Story = { args: { value: 'plane' }, render: (args) => <Picker {...args} /> };

/** Open: the search, the icons (the picked one marked), *Use the hexagon* and the count. A pick applies at once. */
export const Open: Story = {
  args: { value: 'plane', defaultOpen: true },
  render: (args) => <Picker {...args} />,
  play: async ({ args, step }) => {
    const body = within(document.body);
    await step('Picking an icon calls onChange with its name', async () => {
      await userEvent.click(await body.findByRole('option', { name: 'flag' }));
      await expect(args.onChange).toHaveBeenCalledWith('flag');
    });
  },
};

/** A search with no match says so, and the count reads 0 of the set. */
export const NoMatch: Story = {
  args: { defaultOpen: true },
  render: (args) => <Picker {...args} />,
  play: async ({ step }) => {
    const body = within(document.body);
    await step('Typing a word no icon has', async () => {
      await userEvent.type(await body.findByRole('textbox', { name: /Find an icon/ }), 'rocket');
      await expect(await body.findByText(/No icon matches/)).toBeVisible();
    });
  },
};
