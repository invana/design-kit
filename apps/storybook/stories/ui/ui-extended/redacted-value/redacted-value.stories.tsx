import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import {
  AccessLevelBadge,
  PropertyList,
  PropertyRow,
  RedactedValue as Component,
  type RedactedValueProps,
} from '@invana/ui';

import VARIANTS_JSON from '../../../../fixtures/ui-extended/redacted-value.json';
import { attrs, jsx, snippets, sourceFor, variantArg } from '../../../_story/source';
import { VariantGrid, type Variant } from '../../../_story/variant-grid';

interface Row {
  props: Pick<RedactedValueProps, 'level' | 'field' | 'type' | 'token'> & { value?: string };
}

interface ValueVariant extends Variant {
  rows: Row[];
}

const VARIANTS = VARIANTS_JSON as ValueVariant[];

interface Args {
  variant: string;
}

const meta = {
  title: 'UI/UI Extended/RedactedValue',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        language: 'tsx',
        transform: sourceFor(VARIANTS, (picked) =>
          snippets(
            ["import { AccessLevelBadge, PropertyList, PropertyRow, RedactedValue } from '@invana/ui';"],
            picked.map((v) => ({
              comment: v.caption,
              call: v.rows
                .map((r) => jsx('RedactedValue', attrs(r.props)))
                .join('\n'),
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
 * A value exactly as an LLM or a tool received it: the value when Readable, its stand-in when
 * Masked, its name and kind when Metadata only, and nothing when Hidden. Each row shows the field,
 * what was sent, and its level.
 */
export const RedactedValue: Story = {
  render: ({ variant }) => (
    <VariantGrid variants={VARIANTS} variant={variant}>
      {(v) => (
        <PropertyList labelWidth={120}>
          {v.rows.map((r) => (
            <PropertyRow key={r.props.field} label={r.props.field} meta={<AccessLevelBadge level={r.props.level} />}>
              <Component {...r.props} />
            </PropertyRow>
          ))}
        </PropertyList>
      )}
    </VariantGrid>
  ),
  play: async ({ canvasElement }) => {
    const cell = within(within(canvasElement).getByRole('group', { name: VARIANTS[0]!.caption }));
    await expect(cell.getByText('2026-12-11')).toBeInTheDocument();
    await expect(cell.getByText('PERSON_1')).toBeInTheDocument();
    await expect(cell.getByText('phone: string')).toBeInTheDocument();
    await expect(cell.getByText('not sent, not even its name')).toBeInTheDocument();
    await expect(cell.queryByText('national_id: ')).toBeNull();
  },
};
