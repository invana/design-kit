import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { Stack, TypographyMuted, WorldChip as Component, type WorldChipProps, type WorldDefinitionData } from '@invana/ui';

import CELLS_JSON from '../../../../fixtures/ui-extended/world-chip.json';
import WORLDS_JSON from '../../../../fixtures/ui-extended/world-definition.json';
import { attrs, json, jsx, snippets, sourceFor, variantArg } from '../../../_story/source';
import { VariantGrid, type Variant } from '../../../_story/variant-grid';

/** Where the chip sits: on a board's header or in a line of text, and which way it opens. */
interface ChipVariant extends Variant {
  variant: NonNullable<WorldChipProps['variant']>;
  align: NonNullable<WorldChipProps['align']>;
  /** Drawn open, as the canvas shows it. */
  open?: boolean;
  /** Text before the chip: the Assistant's `Reads in`. */
  prefix?: string;
}

const CELLS = CELLS_JSON as ChipVariant[];
// The same Worlds as `WorldDefinition`'s story: one fixture for both.
const WORLDS = WORLDS_JSON as unknown as { caption: string; world: WorldDefinitionData }[];
const worldOf = (caption: string) => (WORLDS.find((w) => w.caption === caption) ?? WORLDS[0]!).world;

interface Args {
  variant: string;
  /** Which kind of World every cell names, by its caption in `world-definition.json`. */
  world: string;
  onAction: (id: string) => void;
  onOpenChange: (open: boolean) => void;
}

const meta = {
  title: 'UI/UI Extended/WorldChip',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        language: 'tsx',
        transform: (code: string, ctx: { args: Args }) =>
          sourceFor(CELLS, (picked) =>
            snippets(
              ["import { WorldChip } from '@invana/ui';"],
              picked.map((c) => ({
                comment: c.caption,
                data: { world: worldOf(ctx.args.world) },
                setup: `// onAction(${json(worldOf(ctx.args.world).action?.id)}): the definition's link; the popover closes.`,
                call: jsx('WorldChip', {
                  world: 'world',
                  ...attrs({ variant: c.variant, align: c.align }),
                  defaultOpen: c.open ? 'true' : undefined,
                  onAction: 'onAction',
                }),
              })),
            ),
          )(code, ctx),
      },
    },
  },
  args: { variant: 'All', world: 'Everything together', onAction: fn(), onOpenChange: fn() },
  argTypes: {
    variant: variantArg(CELLS),
    world: { control: { type: 'select' }, options: WORLDS.map((w) => w.caption) },
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

/**
 * A World's name, read-only: on a board's header (`board`, outlined) or in a line of text
 * (`inline`, as in the Assistant's "Reads in …"). A click, Enter or a tap opens its
 * `WorldDefinition` below it, lined up with the chip's `start` or `end`; the chip stays lit while
 * it is open. Pick the World every cell names with `world` — the twelve kinds of
 * `fixtures/ui-extended/world-definition.json`.
 */
export const WorldChip: Story = {
  render: ({ variant, world, onAction, onOpenChange }) => (
    <VariantGrid variants={CELLS} variant={variant}>
      {(c, log) => {
        const chip = (
          <Component
            world={worldOf(world)}
            variant={c.variant}
            align={c.align}
            defaultOpen={c.open}
            onOpenChange={(open) => {
              onOpenChange(open);
              log('onOpenChange', open);
            }}
            onAction={(id) => {
              onAction(id);
              log('onAction', id);
            }}
          />
        );
        return (
          <Stack direction="row" gap="xs" justify={c.align === 'end' ? 'end' : 'start'}>
            {c.prefix ? <TypographyMuted>{c.prefix}</TypographyMuted> : null}
            {chip}
          </Stack>
        );
      }}
    </VariantGrid>
  ),
  play: async ({ canvasElement, args, step }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const name = 'World EU · H1 2026: what this World sees';

    await step('Close the cell drawn open', async () => {
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
    });

    const chip = within(canvas.getByRole('group', { name: 'On a board' })).getByRole('button', { name });

    await step('A click opens the definition, and the chip says so', async () => {
      await userEvent.click(chip);
      await expect(chip).toHaveAttribute('aria-expanded', 'true');
      const dialog = await body.findByRole('dialog', { name: 'World EU · H1 2026' });
      await expect(within(dialog).getByText('2 of 4 models', { exact: false })).toBeInTheDocument();
      await expect(args.onOpenChange).toHaveBeenCalledWith(true);
    });

    await step('Escape closes it', async () => {
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
      await expect(chip).toHaveAttribute('aria-expanded', 'false');
    });

    await step('The link reaches onAction and closes the popover', async () => {
      await userEvent.click(chip);
      const dialog = await body.findByRole('dialog', { name: 'World EU · H1 2026' });
      await userEvent.click(within(dialog).getByRole('button', { name: 'Open this World in Model' }));
      await expect(args.onAction).toHaveBeenCalledWith('open-world');
      await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
    });
  },
};
