import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { OriginBadge as Component, PropertyList, PropertyRow, type Origin } from '@invana/ui';

import VARIANTS_JSON from '../../../../fixtures/ui-extended/origin-badge.json';
import { snippets, sourceFor, variantArg } from '../../../_story/source';
import { VariantGrid, type Variant } from '../../../_story/variant-grid';

interface OriginVariant extends Variant {
  rows: { origin: Origin; note: string }[];
}

const VARIANTS = VARIANTS_JSON as OriginVariant[];

interface Args {
  variant: string;
}

const meta = {
  title: 'UI/UI Extended/OriginBadge',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        language: 'tsx',
        transform: sourceFor(VARIANTS, (picked) =>
          snippets(
            ["import { OriginBadge, PropertyList, PropertyRow } from '@invana/ui';"],
            picked.map((v) => ({
              comment: v.caption,
              data: { rows: v.rows },
              call: [
                '<PropertyList labelWidth={110}>',
                '  {rows.map(({ origin, note }) => (',
                '    <PropertyRow key={origin} label={<OriginBadge origin={origin} />}>{note}</PropertyRow>',
                '  ))}',
                '</PropertyList>',
              ].join('\n'),
            })),
          ),
        ),
      },
    },
  },
  args: { variant: 'All' },
  argTypes: { variant: variantArg(VARIANTS) },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

/**
 * Where an agent or a skill comes from — `core` · `install` · `graph` · `fork`. Neutral: an origin
 * is not a status. Only `core` carries a lock, and the lock has its own accessible name, because
 * *cannot be removed* is the one thing the word does not say.
 */
export const OriginBadge: Story = {
  render: ({ variant }) => (
    <VariantGrid variants={VARIANTS} variant={variant}>
      {(v) => (
        <PropertyList labelWidth={110}>
          {v.rows.map(({ origin, note }) => (
            <PropertyRow key={origin} label={<Component origin={origin} />}>
              {note}
            </PropertyRow>
          ))}
        </PropertyList>
      )}
    </VariantGrid>
  ),
  play: async ({ canvasElement }) => {
    const cell = within(within(canvasElement).getByRole('group', { name: VARIANTS[0]!.caption }));
    // Only core is locked, and the lock names itself.
    await expect(cell.getAllByRole('img', { name: 'core · cannot be removed' })).toHaveLength(1);
  },
};
