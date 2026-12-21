import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { PaletteSlotPicker, type PaletteSlot } from '@invana/forms';
import { dataVar } from '@invana/styling/color';

/** The theme's 8 data colours, as a Graph's models hold them. */
const HELD: Record<number, string> = { 1: 'AirRoutes', 2: 'NewsArticles', 3: 'Twitter', 7: 'Deals' };
const SLOTS: PaletteSlot[] = Array.from({ length: 8 }, (_, i) => ({
  value: i + 1,
  color: dataVar(i + 1),
  label: `Colour ${i + 1}`,
  note: HELD[i + 1],
  dimmed: HELD[i + 1] !== undefined,
}));

interface Args {
  value: number;
  layout: 'row' | 'list';
  onChange: (value: number) => void;
}

const meta = {
  title: 'Forms/Manual/PaletteSlotPicker',
  parameters: { layout: 'padded' },
  args: { onChange: fn() },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

function Picker({ value: start, layout, onChange }: Args) {
  const [value, setValue] = React.useState(start);
  return (
    <PaletteSlotPicker
      slots={SLOTS}
      value={value}
      layout={layout}
      label="Colour"
      onChange={(next) => {
        setValue(next);
        onChange(next);
      }}
    />
  );
}

/** New model's Colour row: the first free slot picked, the ones in use faded (hover names who holds them). */
export const Row: Story = {
  args: { value: 4, layout: 'row' },
  render: (args) => <Picker {...args} />,
  play: async ({ canvasElement, args, step }) => {
    const canvas = within(canvasElement);
    await step('The arrow keys move and pick', async () => {
      await userEvent.click(canvas.getByRole('radio', { name: 'Colour 4' }));
      await userEvent.keyboard('{ArrowRight}');
      await expect(args.onChange).toHaveBeenLastCalledWith(5);
    });
  },
};

/** A model's page: one line per slot naming who holds it, the model's own checked; a pick applies at once. */
export const List: Story = { args: { value: 1, layout: 'list' }, render: (args) => <Picker {...args} /> };
