import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { ProgressRing as Ring, Stack, TypographyMuted } from '@invana/ui';

import data from '../../../../fixtures/ui/progress-ring.json';
import { snippets, sourceFor, variantArg } from '../../../_story/source';
import { VariantGrid, type Variant } from '../../../_story/variant-grid';

interface RingVariant extends Variant {
  size: 'sm' | 'md';
  values: number[];
}

const VARIANTS = data as RingVariant[];

interface Args {
  variant: string;
}

const meta = {
  title: 'UI/UI/Progress Ring',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        language: 'tsx',
        transform: sourceFor(VARIANTS, (picked) =>
          snippets(
            ["import { ProgressRing, Stack, TypographyMuted } from '@invana/ui';"],
            picked.map((v) => ({
              comment: v.caption,
              call: [
                '<Stack direction="row" gap="sm">',
                `  <ProgressRing size="${v.size}" value={${v.values[2]}} aria-label="Setup" />`,
                `  <TypographyMuted>Setup ${v.values[2] / 25}/4</TypographyMuted>`,
                '</Stack>',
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
 * A small circular progress indicator drawn before a label, from `fixtures/ui/progress-ring.json`:
 * `sm` (16px) and `md` (20px) at 0, 25, 50, 75 and 100. The arc starts at 12 o'clock.
 */
export const ProgressRing: Story = {
  render: ({ variant }) => (
    <VariantGrid variants={VARIANTS} variant={variant}>
      {(v) => (
        <Stack gap="md">
          {v.values.map((value) => (
            <Stack key={value} direction="row" gap="sm">
              <Ring size={v.size} value={value} aria-label={`${v.caption} ${value}%`} />
              <TypographyMuted>{value}%</TypographyMuted>
            </Stack>
          ))}
        </Stack>
      )}
    </VariantGrid>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const rings = canvas.getAllByRole('progressbar');
    await expect(rings).toHaveLength(10);
    await expect(canvas.getByRole('progressbar', { name: 'Small 50%' })).toHaveAttribute('aria-valuenow', '50');
  },
};
