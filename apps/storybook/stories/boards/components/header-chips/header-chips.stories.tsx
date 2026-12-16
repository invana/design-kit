import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { Board, type ActionContext, type BoardSpec } from '@invana/boards';

import data from '../../../../fixtures/board/header-chips.json';
import { jsx, snippets, sourceFor, variantArg } from '../../../_story/source';
import { VariantGrid, type Variant } from '../../../_story/variant-grid';

interface ChipsVariant extends Variant {
  spec: BoardSpec;
}

// JSON widens the literal unions; the shapes are the board's own.
const VARIANTS = data as unknown as ChipsVariant[];

interface Args {
  variant: string;
  onAction: (id: string, ctx?: ActionContext) => void;
}

const meta = {
  title: 'Boards/Components/HeaderChips',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        language: 'tsx',
        transform: sourceFor(VARIANTS, (picked) =>
          snippets(
            ["import { Board } from '@invana/boards';"],
            picked.map((v) => ({
              comment: v.caption,
              data: { spec: v.spec },
              setup:
                "// A World chip's link reports its id: onAction(\"open-world\"); the host opens the World in Model.\nconst onAction = (id, ctx) => api.send({ id, ...ctx });",
              call: jsx('Board', { spec: 'spec', onAction: 'onAction' }),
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
 * A board header's chips. A plain chip is a `Badge`; a chip with a `world` is the World the board
 * reads, drawn as a `WorldChip` — read-only, a click opens what it sees. The definition's link
 * dispatches `onAction(id)`. Data: `fixtures/board/header-chips.json`.
 */
export const HeaderChips: Story = {
  render: (args) => (
    <VariantGrid variants={VARIANTS} variant={args.variant}>
      {(v, log) => (
        <Board
          spec={v.spec}
          onAction={(id, ctx) => {
            args.onAction(id, ctx);
            log('onAction', { id, ...ctx });
          }}
        />
      )}
    </VariantGrid>
  ),
  play: async ({ canvasElement, args, step }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);

    await step('A plain chip is not a control', async () => {
      const cell = within(canvas.getByRole('group', { name: 'Chips — a plain label' }));
      await expect(cell.queryByRole('button', { name: /what this World sees/ })).toBeNull();
    });

    await step("The World chip opens what the board reads, and its link reaches onAction", async () => {
      const cell = within(canvas.getByRole('group', { name: 'A World chip — what the board reads' }));
      await userEvent.click(cell.getByRole('button', { name: 'World EU · H1 2026: what this World sees' }));
      const dialog = await body.findByRole('dialog', { name: 'World EU · H1 2026' });
      await userEvent.click(within(dialog).getByRole('button', { name: 'Open this World in Model' }));
      await expect(args.onAction).toHaveBeenCalledWith('open-world', undefined);
      await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
    });
  },
};
