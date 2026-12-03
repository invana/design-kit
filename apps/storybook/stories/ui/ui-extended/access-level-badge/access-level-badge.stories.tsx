import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { AccessLevelBadge as Component, PropertyList, PropertyRow, type AccessLevelBadgeProps } from '@invana/ui';

import VARIANTS_JSON from '../../../../fixtures/ui-extended/access-level-badge.json';
import { attrs, jsx, snippets, sourceFor, variantArg } from '../../../_story/source';
import { VariantGrid, type Variant } from '../../../_story/variant-grid';

interface Row {
  props: Pick<AccessLevelBadgeProps, 'level'> & { label?: string };
  note: string;
}

interface BadgeVariant extends Variant {
  rows: Row[];
}

const VARIANTS = VARIANTS_JSON as BadgeVariant[];

interface Args {
  variant: string;
}

const meta = {
  title: 'UI/UI Extended/AccessLevelBadge',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        language: 'tsx',
        transform: sourceFor(VARIANTS, (picked) =>
          snippets(
            ["import { AccessLevelBadge } from '@invana/ui';"],
            picked.map((v) => ({
              comment: v.caption,
              call: v.rows.map((r) => jsx('AccessLevelBadge', attrs(r.props))).join('\n'),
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
 * One rung of an access ladder, its colour fixed by the rung: what a reader gets of a field or a
 * path. Destructive is nothing, muted is names only, info is stand-ins or reading, warning is real
 * values or writing.
 */
export const AccessLevelBadge: Story = {
  render: ({ variant }) => (
    <VariantGrid variants={VARIANTS} variant={variant}>
      {(v) => (
        <PropertyList labelWidth={140}>
          {v.rows.map((r) => (
            <PropertyRow key={r.props.level} label={<Component {...r.props} />}>
              {r.note}
            </PropertyRow>
          ))}
        </PropertyList>
      )}
    </VariantGrid>
  ),
  play: async ({ canvasElement }) => {
    const cell = within(within(canvasElement).getByRole('group', { name: 'Fields' }));
    for (const name of ['Hidden', 'Metadata only', 'Masked', 'Readable']) {
      await expect(cell.getByText(name)).toBeInTheDocument();
    }
    const labelled = within(within(canvasElement).getByRole('group', { name: 'With a label' }));
    await expect(labelled.getByText('Read · cap')).toBeInTheDocument();
  },
};
