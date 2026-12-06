import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { ApprovalCard, type ApprovalState } from '@invana/ui';

import DATA from '../../../../fixtures/ui-extended/approval-card.json';

interface Args {
  state: ApprovalState;
  destructive: boolean;
  busy: boolean;
  onApproveOnce: () => void;
  onApproveSession: () => void;
  onDeny: () => void;
}

const meta = {
  title: 'UI/UI Extended/ApprovalCard',
  parameters: { layout: 'padded' },
  args: {
    state: 'pending',
    destructive: false,
    busy: false,
    onApproveOnce: fn(),
    onApproveSession: fn(),
    onDeny: fn(),
  },
  argTypes: {
    state: { control: 'inline-radio', options: ['pending', 'approved', 'denied', 'expired'] },
  },
  render: (args) => (
    <div style={{ width: 376 }}>
      <ApprovalCard
        tool={DATA.tool}
        verb={DATA.verb}
        reason={DATA.reason}
        args={DATA.args}
        note={DATA.note}
        outcome={args.state === 'pending' ? undefined : DATA.outcomes[args.state]}
        {...args}
      />
    </div>
  ),
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

/**
 * A tool call its job sets to **Ask**, waiting for the person: the tool, its
 * verb, and the arguments exactly as they will run, stand-ins swapped back for
 * the reader. **Approve once** runs them as saved; **Approve for this
 * conversation** lets the tool run again in it; **Deny** tells the LLM no.
 */
export const Pending: Story = {
  play: async ({ canvasElement, args, step }) => {
    const c = within(canvasElement);
    await step('The call is shown as it will run', async () => {
      await expect(c.getByText('#cases')).toBeVisible();
      await expect(c.getByText('Waiting for you')).toBeVisible();
    });
    await step('Each decision reports itself', async () => {
      await userEvent.click(c.getByRole('button', { name: 'Approve once' }));
      await expect(args.onApproveOnce).toHaveBeenCalled();
      await userEvent.click(c.getByRole('button', { name: 'Deny' }));
      await expect(args.onDeny).toHaveBeenCalled();
    });
  },
};

/** Settled: the buttons give way to what happened. */
export const States: Story = {
  render: (args) => (
    <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(2, 376px)' }}>
      {(['pending', 'approved', 'denied', 'expired'] as const).map((s) => (
        <ApprovalCard
          key={s}
          tool={DATA.tool}
          verb={DATA.verb}
          reason={DATA.reason}
          args={DATA.args}
          note={DATA.note}
          state={s}
          outcome={s === 'pending' ? undefined : DATA.outcomes[s]}
          onApproveOnce={args.onApproveOnce}
          onApproveSession={args.onApproveSession}
          onDeny={args.onDeny}
        />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await expect(c.getAllByRole('button', { name: 'Approve once' })).toHaveLength(1);
    await expect(c.getByText('Denied by you · 09:03 · nothing was sent')).toBeVisible();
  },
};

/** A tool that says it cannot be undone carries the mark beside its verb. */
export const Destructive: Story = { args: { destructive: true } };
