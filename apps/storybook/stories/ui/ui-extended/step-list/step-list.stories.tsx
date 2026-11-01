import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { StepList as Component, TypographyMuted, type StepListStep } from '@invana/ui';

import VARIANTS_JSON from '../../../../fixtures/ui-extended/step-list.json';
import { jsx, snippets, sourceFor, variantArg } from '../../../_story/source';
import { VariantGrid, type Log, type Variant } from '../../../_story/variant-grid';

interface StepListVariant extends Variant {
  steps: StepListStep[];
}

const VARIANTS = VARIANTS_JSON as StepListVariant[];

interface Args {
  variant: string;
  onPick: (id: string) => void;
}

const meta = {
  title: 'UI/UI Extended/StepList',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        language: 'tsx',
        transform: sourceFor(VARIANTS, (picked) =>
          snippets(
            ["import { StepList } from '@invana/ui';"],
            picked.map((v) => ({
              comment: v.caption,
              data: { steps: v.steps },
              setup: '// onPick receives the id of a done step: "database".',
              call: jsx('StepList', { steps: 'steps', onPick: 'onPick' }),
            })),
          ),
        ),
      },
    },
  },
  args: { variant: 'All', onPick: fn() },
  argTypes: { variant: variantArg(VARIANTS) },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

function Live({ v, log, onPick }: { v: StepListVariant; log: Log; onPick: Args['onPick'] }) {
  const [back, setBack] = React.useState<string | null>(null);
  const pick = (id: string) => {
    onPick(id);
    log('onPick', id);
    setBack(id);
  };
  return (
    <>
      <Component steps={v.steps} onPick={pick} />
      {back ? <TypographyMuted>Back to {back}</TypographyMuted> : null}
    </>
  );
}

/**
 * A wizard's steps, top to bottom — from `fixtures/ui-extended/step-list.json`. The marker says
 * the state: a number not reached, a tick done, filled current, `!` failed. Only a done step links
 * back: pick one and `onPick` sends its id. A step not reached is never a link.
 */
export const StepList: Story = {
  render: ({ variant, onPick }) => (
    <VariantGrid variants={VARIANTS} variant={variant}>
      {(v, log) => <Live v={v} log={log} onPick={onPick} />}
    </VariantGrid>
  ),
  play: async ({ canvasElement, args, step }) => {
    const cell = within(within(canvasElement).getByRole('group', { name: VARIANTS[0]!.caption }));
    await step('A done step links back', async () => {
      await userEvent.click(cell.getByRole('button', { name: 'Database · done' }));
      await expect(args.onPick).toHaveBeenCalledWith('database');
    });
    await step('The current step is marked, and no step ahead is a link', async () => {
      await expect(cell.getByText('Team').closest('li')).toHaveAttribute('aria-current', 'step');
      await expect(cell.queryByRole('button', { name: /Review/ })).toBeNull();
    });
  },
};
