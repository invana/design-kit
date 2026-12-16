import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Stack, TypographyMuted, WorldDefinition as Component, type WorldDefinitionData } from '@invana/ui';

import VARIANTS_JSON from '../../../../fixtures/ui-extended/world-definition.json';
import { json, snippets, sourceFor, variantArg } from '../../../_story/source';
import { VariantGrid, type Variant } from '../../../_story/variant-grid';

/** One kind of World, as the design canvas's "every kind of World" sheet lists them. */
interface WorldVariant extends Variant {
  /** What makes this kind of World, under its caption. */
  note: string;
  world: WorldDefinitionData;
}

// JSON widens the literal unions (`kind`, `op`); the shapes are the component's own.
const VARIANTS = VARIANTS_JSON as unknown as WorldVariant[];

interface Args {
  variant: string;
  onAction: (id: string) => void;
}

const meta = {
  title: 'UI/UI Extended/WorldDefinition',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        language: 'tsx',
        transform: sourceFor(VARIANTS, (picked) =>
          snippets(
            ["import { WorldDefinition } from '@invana/ui';"],
            picked.map((v) => ({
              comment: v.caption,
              data: { world: v.world },
              setup: `// onAction(${json(v.world.action?.id)}): open the World where it is edited.`,
              call: '<WorldDefinition {...world} onAction={onAction} />',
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
 * What a World is about — its scope, never access — as the card its chip opens: name and what it holds, a warning if it cannot
 * answer, then a row for each thing the World uses — a row it does not use is not drawn — and a
 * link to Model. Every kind of World from the design canvas, one per cell. The link (and a long
 * condition's `open in Model`) fires `onAction(id)`. Data: `fixtures/ui-extended/world-definition.json`.
 */
export const WorldDefinition: Story = {
  render: ({ variant, onAction }) => (
    <VariantGrid variants={VARIANTS} variant={variant}>
      {(v, log) => (
        <Stack gap="sm">
          <TypographyMuted>{v.note}</TypographyMuted>
          <Component
            {...v.world}
            onAction={(id) => {
              onAction(id);
              log('onAction', id);
            }}
          />
        </Stack>
      )}
    </VariantGrid>
  ),
  play: async ({ canvasElement, args, step }) => {
    const canvas = within(canvasElement);
    const cell = (caption: string) => within(canvas.getByRole('group', { name: caption }));

    await step('A row the World does not use is absent', async () => {
      const fleet = cell('Models only');
      await expect(fleet.getByText('Sees')).toBeInTheDocument();
      for (const row of ['Leaves out', 'Time', 'Place', 'Where', 'Around'])
        await expect(fleet.queryByText(row)).toBeNull();
    });

    await step('A World shows scope only: no LLM and no access level', async () => {
      const all = cell('Everything together');
      await expect(all.getByText('Leaves out')).toBeInTheDocument();
      for (const word of ['LLM', 'Hidden', 'Readable', 'Sends to'])
        await expect(all.queryByText(word)).toBeNull();
    });

    await step('A broken World shows its warning before its rows', async () => {
      const broken = cell('Broken');
      const warning = broken.getByRole('alert');
      await expect(warning).toHaveTextContent('route.since is gone');
      const sees = broken.getByText('Sees');
      await expect(warning.compareDocumentPosition(sees) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });

    await step('Long conditions are cut short and counted', async () => {
      const hubs = cell('Conditions');
      await expect(hubs.getByRole('button', { name: '+ 5 more lines' })).toBeInTheDocument();
      await expect(hubs.getByRole('button', { name: /\+ 1 more type · country · open in Model/ })).toBeInTheDocument();
    });

    await step('A box is marked on a map', async () => {
      await expect(cell('Geo box').getByRole('img', { name: 'Box west 4, south 54, east 32, north 71' })).toBeInTheDocument();
    });

    await step('The link reaches onAction', async () => {
      await userEvent.click(cell('Broken').getByRole('button', { name: 'Fix in Model' }));
      await expect(args.onAction).toHaveBeenCalledWith('fix-world');
    });
  },
};
