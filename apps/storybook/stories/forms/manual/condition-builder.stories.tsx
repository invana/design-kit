import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { type Condition, ConditionBuilder, type ConditionProperty } from '@invana/forms';

interface Args {
  onChange: (next: Condition | null) => void;
}

const meta = {
  title: 'Forms/Manual/ConditionBuilder',
  parameters: { layout: 'padded' },
  args: { onChange: fn() },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

const ORDERED = ['eq', 'ne', 'lt', 'lte', 'gt', 'gte', 'in'] as const;

/** An airport's properties, each with the ops its range takes. */
const AIRPORT: ConditionProperty[] = [
  { name: 'country', ops: ['eq', 'ne', 'in', 'contains'] },
  { name: 'runways', ops: [...ORDERED], kind: 'number' },
  { name: 'elevation', ops: [...ORDERED], kind: 'number' },
  { name: 'opened', ops: [...ORDERED] },
  { name: 'international', ops: ['eq', 'ne'], kind: 'boolean' },
];

/** Airports in Germany, France or the Netherlands, or with three runways or more below 500 m. */
const EUROPE_OR_BIG: Condition = {
  any: [
    { property: 'country', op: 'in', value: ['DE', 'FR', 'NL'] },
    {
      all: [
        { property: 'runways', op: 'gte', value: 3 },
        { property: 'elevation', op: 'lt', value: 500 },
      ],
    },
  ],
};

function AirportConditions({
  start,
  errors,
  onChange,
}: Args & { start: Condition | null; errors?: Record<string, string> }) {
  const [value, setValue] = React.useState<Condition | null>(start);
  return (
    <div className="w-[720px]">
      <ConditionBuilder
        label="airport conditions"
        properties={AIRPORT}
        value={value}
        errors={errors}
        onChange={(next) => {
          setValue(next);
          onChange(next);
        }}
      />
    </div>
  );
}

/**
 * A World's condition on one type, as the World dialog's Conditions tab draws it: the outer group
 * matches **Any**, so an airport passes when it is in one of three countries **or** passes the inner
 * **All** group. Each filter is a property, an op its range takes and a value; `in` takes a
 * comma-separated list. Add a group is off at the third level, and both Add buttons once 20 filters
 * are there. A group whose last filter goes goes with it.
 */
export const ConditionBuilderStory: Story = {
  name: 'ConditionBuilder',
  render: (args) => <AirportConditions {...args} start={EUROPE_OR_BIG} />,
  play: async ({ canvasElement, args, step }) => {
    const canvas = within(canvasElement);
    await step('The outer group matches All instead of Any', async () => {
      const outer = canvas.getByRole('radiogroup', {
        name: 'airport conditions: match',
      });
      await userEvent.click(within(outer).getByRole('radio', { name: 'All' }));
      await expect(args.onChange).toHaveBeenLastCalledWith({
        all: EUROPE_OR_BIG.any,
      });
    });
    await step('A typed list is sent as one', async () => {
      const input = canvas.getByLabelText('condition 1 value');
      await userEvent.clear(input);
      await userEvent.type(input, 'DE, IT');
      await expect(args.onChange).toHaveBeenLastCalledWith({
        all: [{ property: 'country', op: 'in', value: ['DE', 'IT'] }, EUROPE_OR_BIG.any[1]],
      });
    });
    await step('Removing the inner group leaves the outer one', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Remove group 1' }));
      await expect(args.onChange).toHaveBeenLastCalledWith({
        all: [{ property: 'country', op: 'in', value: ['DE', 'IT'] }],
      });
    });
    await step('Removing the last filter leaves no condition', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Remove condition 1' }));
      await expect(args.onChange).toHaveBeenLastCalledWith(null);
    });
  },
};

/** A filter the engine refused, named under its row by path: `contains` takes text, `opened` is a date. */
export const Refused: Story = {
  render: (args) => (
    <AirportConditions
      {...args}
      start={{
        any: [
          { property: 'country', op: 'in', value: ['DE', 'FR', 'NL'] },
          {
            all: [
              { property: 'runways', op: 'gte', value: 3 },
              { property: 'opened', op: 'contains', value: '2026' },
            ],
          },
        ],
      }}
      errors={{ '1.1': 'contains takes text; opened is a date' }}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('alert')).toHaveTextContent('contains takes text; opened is a date');
    await expect(canvas.getByLabelText('condition 3 operator: contains')).toHaveTextContent('contains');
  },
};

/** No condition yet: one empty All group, and a first filter to add. */
export const Empty: Story = {
  render: (args) => <AirportConditions {...args} start={null} />,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: /Add a condition/ }));
    await expect(args.onChange).toHaveBeenLastCalledWith({
      all: [{ property: 'country', op: 'eq', value: '' }],
    });
  },
};
