import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { AlertBlock } from '@invana/blocks';

import { BLOCK_VARIANTS } from '../../../../fixtures/blocks';
import { LiveBlock, type BlockAction } from '../../../_story/live-block';
import { jsx, snippets, sourceFor, variantArg } from '../../../_story/source';
import { VariantGrid } from '../../../_story/variant-grid';

const VARIANTS = BLOCK_VARIANTS.alert;

interface Args {
  variant: string;
  onAction: BlockAction;
}

const meta = {
  title: 'Blocks/Components/Alert',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        language: 'tsx',
        transform: sourceFor(VARIANTS, (picked) =>
          snippets(
            ["import { AlertBlock } from '@invana/blocks';"],
            picked.map((v) => ({
              comment: v.caption,
              data: { spec: v.spec },
              setup: '// Each action sends its id; an error\'s first is the fix.\nconst onAction = (action, id) => { /* "fix" */ };',
              call: jsx('AlertBlock', {
                spec: 'spec',
                onAction: 'onAction',
              }),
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
 * A problem the person can fix, where they work: who cannot do what, what blocks it, the fix first
 * (primary in an `error`), the rest after it, and the engine's code small. `warning` happened
 * partly; `info` waits on the person. Each action sends its id.
 */
export const Alert: Story = {
  render: ({ variant, onAction }) => (
    <VariantGrid variants={VARIANTS} variant={variant}>
      {(v, log) => <LiveBlock component={AlertBlock} variant={v} onAction={onAction} log={log} />}
    </VariantGrid>
  ),
  play: async ({ canvasElement, args, step }) => {
    const cell = (caption: string) => within(within(canvasElement).getByRole('group', { name: caption }));
    const c = cell("A model hidden by the LLM's cap");
    await step('The alert names who cannot do what, and why', async () => {
      await expect(c.getByRole('alert')).toHaveTextContent("Claude can't reach Landscape.");
      await expect(c.getByRole('alert')).toHaveTextContent('access.hidden · cap');
    });
    await step('The fix sends its id', async () => {
      await userEvent.click(c.getByRole('button', { name: 'Fix: add Landscape at Metadata only' }));
      await expect(args.onAction).toHaveBeenCalledWith('action', 'fix');
    });
  },
};
