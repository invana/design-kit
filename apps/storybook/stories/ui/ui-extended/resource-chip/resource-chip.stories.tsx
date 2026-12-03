import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Briefcase, Plug, ShieldCheck, Sparkles } from 'lucide-react';
import { PropertyList, PropertyRow, ResourceChip as Component, type ResourceChipProps, type ResourceTag } from '@invana/ui';

import VARIANTS_JSON from '../../../../fixtures/ui-extended/resource-chip.json';
import { attrs, jsx, snippets, sourceFor, variantArg } from '../../../_story/source';
import { VariantGrid, type Log, type Variant } from '../../../_story/variant-grid';

/** Icons JSON names by key; the kit ships icon-agnostic, so the story supplies them. */
const ICONS = { job: Briefcase, cap: ShieldCheck, llm: Sparkles, mcp: Plug };
const ICON_NAMES = { job: 'Briefcase', cap: 'ShieldCheck', llm: 'Sparkles', mcp: 'Plug' };

interface Chip {
  props: Pick<ResourceChipProps, 'kind' | 'muted'> & { name: string };
  icon: keyof typeof ICONS;
  tag?: ResourceTag & { label: string };
  note: string;
}

interface ChipVariant extends Variant {
  chips: Chip[];
  /** The chips open what they name. */
  open?: boolean;
}

const VARIANTS = VARIANTS_JSON as ChipVariant[];

interface Args {
  variant: string;
  onOpen: (name: string) => void;
}

const meta = {
  title: 'UI/UI Extended/ResourceChip',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        language: 'tsx',
        transform: sourceFor(VARIANTS, (picked) =>
          snippets(
            [
              "import { Briefcase, Plug, ShieldCheck, Sparkles } from 'lucide-react';",
              "import { ResourceChip } from '@invana/ui';",
            ],
            picked.map((v) => ({
              comment: v.caption,
              setup: v.open ? '// Opens the policy the chip names.' : undefined,
              call: v.chips
                .map((c) =>
                  jsx('ResourceChip', {
                    icon: `<${ICON_NAMES[c.icon]} />`,
                    ...attrs(c.props),
                    tag: c.tag ? JSON.stringify(c.tag).replace(/"(\w+)":/g, '$1: ') : undefined,
                    onOpen: v.open ? 'onOpen' : undefined,
                  }),
                )
                .join('\n'),
            })),
          ),
        ),
      },
    },
  },
  args: { variant: 'All', onOpen: fn() },
  argTypes: { variant: variantArg(VARIANTS) },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

function Live({ v, onOpen, log }: { v: ChipVariant; onOpen: Args['onOpen']; log: Log }) {
  return (
    <PropertyList labelWidth={260}>
      {v.chips.map((c) => {
        const Icon = ICONS[c.icon];
        const open = v.open
          ? () => {
              onOpen(c.props.name);
              log('onOpen', c.props.name);
            }
          : undefined;
        return (
          <PropertyRow
            key={c.props.name}
            label={
              <Component
                icon={<Icon />}
                {...c.props}
                tag={c.tag}
                onOpen={open}
              />
            }
          >
            {c.note}
          </PropertyRow>
        );
      })}
    </PropertyList>
  );
}

/**
 * A thing a rule names — a policy, an LLM provider, an MCP server — as a chip: its icon, its name
 * and a muted word for its kind. Its state (Private or Cloud, sees nothing) goes in `tag`, never in
 * the chip's colour. With `onOpen` it is a button: pick it and `onOpen` fires.
 */
export const ResourceChip: Story = {
  render: ({ variant, onOpen }) => (
    <VariantGrid variants={VARIANTS} variant={variant}>
      {(v, log) => <Live v={v} onOpen={onOpen} log={log} />}
    </VariantGrid>
  ),
  play: async ({ canvasElement, args, step }) => {
    const canvas = within(canvasElement);
    await step('A destination shows where it is', async () => {
      const cell = within(canvas.getByRole('group', { name: 'Destinations' }));
      await expect(cell.getByText('anthropic-main')).toBeInTheDocument();
      await expect(cell.getAllByText('Cloud')).toHaveLength(2);
    });
    await step('An opening chip is a button', async () => {
      const cell = within(canvas.getByRole('group', { name: 'Opens' }));
      await userEvent.click(cell.getByRole('button', { name: /Records finder/ }));
      await expect(args.onOpen).toHaveBeenCalledWith('Records finder');
    });
  },
};
