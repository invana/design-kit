import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { ApprovalAsk } from '@invana/blocks';

import { BLOCK_VARIANTS } from '../../../../fixtures/blocks';
import { LiveBlock, type BlockAction } from '../../../_story/live-block';
import { jsx, snippets, sourceFor, variantArg } from '../../../_story/source';
import { VariantGrid } from '../../../_story/variant-grid';

const VARIANTS = BLOCK_VARIANTS.approval;

interface Args {
  variant: string;
  onAction: BlockAction;
}

const meta = {
  title: 'Blocks/Components/Approval',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        language: 'tsx',
        transform: sourceFor(VARIANTS, (picked) =>
          snippets(
            ["import { ApprovalAsk } from '@invana/blocks';"],
            picked.map((v) => ({
              comment: v.caption,
              data: { spec: v.spec },
              setup: '// reply with "once", "session" or "deny".\nconst onAction = (action, value) => {};',
              call: jsx('ApprovalAsk', { spec: 'spec', onAction: 'onAction' }),
            })),
          ),
        ),
      },
    },
  },
  args: { variant: 'All', onAction: fn() },
  argTypes: { variant: variantArg(VARIANTS) },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

/**
 * A tool call its job sets to **Ask**, in the thread where the call stands:
 * the tool, its verb and the arguments exactly as they will run. It replies
 * `once` (**Approve once**), `session` (**Approve for this conversation**) or
 * `deny` (**Deny**). While the decision is on its way (`busy`) it stays
 * open and its buttons wait. Answered or expired, it says what happened; a
 * tool that cannot be undone carries the mark.
 */
export const Approval: Story = {
  render: ({ variant, onAction }) => (
    <VariantGrid variants={VARIANTS} variant={variant}>
      {(v, log) => <LiveBlock component={ApprovalAsk} variant={v} onAction={onAction} log={log} />}
    </VariantGrid>
  ),
  play: async ({ canvasElement, args, step }) => {
    const cell = (caption: string) => within(within(canvasElement).getByRole('group', { name: caption }));
    const waiting = cell('Waiting for you');
    await step('Approve once replies once, and the card settles as approved', async () => {
      await userEvent.click(waiting.getByRole('button', { name: 'Approve once' }));
      await expect(args.onAction).toHaveBeenCalledWith('reply', 'once');
      await expect(waiting.getByText('Approved')).toBeVisible();
    });
    await step('While a decision is on its way, every button waits', async () => {
      for (const name of ['Approve once', 'Approve for this conversation', 'Deny'])
        await expect(cell('Deciding').getByRole('button', { name })).toBeDisabled();
    });
    await step('A settled request offers nothing', async () => {
      await expect(cell('Approved').queryByRole('button', { name: 'Approve once' })).toBeNull();
    });
  },
};
