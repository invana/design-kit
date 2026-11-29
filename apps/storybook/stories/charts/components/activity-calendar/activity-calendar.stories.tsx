import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { ActivityCalendar as Chart, type ActivityDay } from '@invana/charts';

interface Args {
  onPin: (date: string | null) => void;
}

const meta = {
  title: 'Charts/Components/ActivityCalendar',
  parameters: { layout: 'padded' },
  args: { onPin: fn() },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

/** 53 weeks to 2026-11-29: weekdays busier than weekends, a quiet fortnight in August, three refused days. */
function year(): ActivityDay[] {
  const end = Date.UTC(2026, 10, 29);
  const days: ActivityDay[] = [];
  for (let i = 370; i >= 0; i--) {
    const at = new Date(end - i * 86_400_000);
    const date = at.toISOString().slice(0, 10);
    const weekend = at.getUTCDay() === 0 || at.getUTCDay() === 6;
    const august = at.getUTCMonth() === 7 && at.getUTCDate() < 15;
    const value = i > 360 ? null : august ? 0 : ((i * 37) % 97) * (weekend ? 2 : 14);
    days.push({ date, value, ...(i === 40 || i === 41 || i === 120 ? { mark: 'refused' as const } : {}) });
  }
  return days;
}

/** The calendar with its pinned day held here, as a page would hold it. */
function PinnedYear({ onPin }: Args) {
  const [pinned, setPinned] = React.useState<string | null>(null);
  return (
    <Chart
      aria-label="Queries per day, the last 53 weeks"
      days={year()}
      noun="query"
      nounPlural="queries"
      pinned={pinned}
      onPin={(d) => {
        setPinned(d);
        onPin(d);
      }}
    />
  );
}

/**
 * A year of a Graph's queries, a cell a day: weeks left to right, weekdays top to bottom, a busier
 * day darker in one hue, in four fixed levels of the busiest day shown. A quiet day is faint, a day
 * with no record hollow, and a refused day takes the status colour — never a darker cell. Each
 * cell's title names the day and its count; with `onPin` a recorded day is a button.
 */
export const ActivityCalendar: Story = {
  render: ({ onPin }) => <PinnedYear onPin={onPin} />,
  play: async ({ canvasElement, args, step }) => {
    const chart = within(within(canvasElement).getByRole('group', { name: 'Queries per day, the last 53 weeks' }));
    await step('A day names its count, and a refused day is marked', async () => {
      await expect(chart.getAllByTitle(/· refused$/).length).toBe(3);
      await expect(chart.getAllByTitle(/· no record$/).length).toBe(10);
      await expect(chart.getByText('refused')).toBeInTheDocument();
    });
    await step('A recorded day pins and lets go', async () => {
      const day = chart.getByRole('button', { name: /^29 Nov · / });
      await userEvent.click(day);
      await expect(args.onPin).toHaveBeenCalledWith('2026-11-29');
      await expect(day).toHaveAttribute('aria-pressed', 'true');
      await userEvent.click(day);
      await expect(args.onPin).toHaveBeenLastCalledWith(null);
    });
  },
};
