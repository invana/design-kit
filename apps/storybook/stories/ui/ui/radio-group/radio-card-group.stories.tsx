import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { RadioCardGroup, RadioCardGroupItem } from '@invana/forms';

const meta = {
  title: 'UI/UI/RadioCardGroup',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const CARDS = [
  { value: 'blank', title: 'Blank', description: 'An empty model. Add types one by one.' },
  { value: 'file', title: 'A file', description: 'Import a model file (JSON or YAML) you exported before.' },
  { value: 'starter', title: 'A starter', description: 'Begin from a ready-made model for a common domain.' },
  { value: 'data', title: 'From the data', description: 'Read the graph and draft the types it already holds.' },
];

function Group({ cards, columns }: { cards: { value: string; title: string; description: string; disabled?: boolean }[]; columns?: number }) {
  const [value, setValue] = React.useState('blank');
  return (
    <RadioCardGroup value={value} onValueChange={setValue} columns={columns} aria-label="Start from" className="max-w-4xl">
      {cards.map((c) => (
        <RadioCardGroupItem key={c.value} value={c.value} title={c.title} description={c.description} disabled={c.disabled} />
      ))}
    </RadioCardGroup>
  );
}

/** Four equal cards; the checked one wears the primary outline. Arrow keys move the choice. */
export const Default: Story = {
  render: () => <Group cards={CARDS} />,
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('radiogroup', { name: 'Start from' });
    await userEvent.click(within(group).getByRole('radio', { name: /A starter/ }));
    await expect(within(group).getByRole('radio', { name: /A starter/ })).toBeChecked();
    // Radix moves focus on the first arrow after a click without checking; Space chooses the focused card.
    await userEvent.keyboard('{ArrowRight}');
    await expect(within(group).getByRole('radio', { name: /From the data/ })).toHaveFocus();
    await userEvent.keyboard(' ');
    await expect(within(group).getByRole('radio', { name: /From the data/ })).toBeChecked();
  },
};

/** A disabled card is dimmed; its description gives the reason. */
export const OneDisabled: Story = {
  render: () => (
    <Group cards={CARDS.map((c) => (c.value === 'data' ? { ...c, disabled: true, description: 'This graph has no data yet.' } : c))} />
  ),
};

/** Long descriptions wrap inside the card; the cards keep equal width. */
export const LongDescription: Story = {
  render: () => (
    <Group
      cards={CARDS.map((c) =>
        c.value === 'starter'
          ? { ...c, description: 'Begin from a ready-made model for a common domain: airlines, e-commerce, social, or a knowledge base. Every type and link can be changed afterwards, and nothing is saved until you publish.' }
          : c,
      )}
    />
  ),
};

/** `columns` fixes the count; the cards wrap onto a second row. */
export const TwoColumns: Story = { render: () => <Group cards={CARDS} columns={2} /> };
