import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { PolicyChip as Component, Stack, TypographyMuted, type PolicyChipProps, type PolicyDefinitionData } from '@invana/ui';

import CELLS_JSON from '../../../../fixtures/ui-extended/policy-chip.json';
import POLICIES_JSON from '../../../../fixtures/ui-extended/policy-definition.json';
import { attrs, json, jsx, snippets, sourceFor, variantArg } from '../../../_story/source';
import { VariantGrid, type Variant } from '../../../_story/variant-grid';

/** Where the chip sits, and what it carries. */
interface ChipVariant extends Variant {
  variant: NonNullable<PolicyChipProps['variant']>;
  align: NonNullable<PolicyChipProps['align']>;
  /** Steps the policy blocked in this conversation. */
  blocked?: number;
  /** Drawn open, as the canvas shows it. */
  open?: boolean;
  /** Text before the chip: the Assistant's `under`. */
  prefix?: string;
}

const CELLS = CELLS_JSON as ChipVariant[];
// The same policies as `PolicyDefinition`'s story: one fixture for both.
const POLICIES = POLICIES_JSON as unknown as { caption: string; policy: PolicyDefinitionData }[];
const policyOf = (caption: string) => (POLICIES.find((p) => p.caption === caption) ?? POLICIES[0]!).policy;

interface Args {
  variant: string;
  /** Which case every cell names, by its caption in `policy-definition.json`. */
  policy: string;
  onAction: (id: string) => void;
  onOpenChange: (open: boolean) => void;
}

const meta = {
  title: 'UI/UI Extended/PolicyChip',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        language: 'tsx',
        transform: (code: string, ctx: { args: Args }) =>
          sourceFor(CELLS, (picked) =>
            snippets(
              ["import { PolicyChip } from '@invana/ui';"],
              picked.map((c) => ({
                comment: c.caption,
                data: { policy: policyOf(ctx.args.policy) },
                setup: `// onAction(${json(policyOf(ctx.args.policy).action?.id)}): the definition's link; the popover closes.`,
                call: jsx('PolicyChip', {
                  policy: 'policy',
                  ...attrs({ variant: c.variant, align: c.align }),
                  blocked: c.blocked ? String(c.blocked) : undefined,
                  defaultOpen: c.open ? 'true' : undefined,
                  onAction: 'onAction',
                }),
              })),
            ),
          )(code, ctx),
      },
    },
  },
  args: { variant: 'All', policy: 'A tool off, one that asks', onAction: fn(), onOpenChange: fn() },
  argTypes: {
    variant: variantArg(CELLS),
    policy: { control: { type: 'select' }, options: POLICIES.map((p) => p.caption) },
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

/**
 * The policy the assistant works under, read-only: 🛡, its name, where it sends (Private or Cloud)
 * and how many steps it blocked — so a reader who never clicks still sees whether anything leaves.
 * A click, Enter or a tap opens its `PolicyDefinition`; a state that stops the assistant tints the
 * chip. Pick the case every cell names with `policy` — the twelve of
 * `fixtures/ui-extended/policy-definition.json`.
 */
export const PolicyChip: Story = {
  render: ({ variant, policy, onAction, onOpenChange }) => (
    <VariantGrid variants={CELLS} variant={variant}>
      {(c, log) => (
        <Stack direction="row" gap="xs" justify={c.align === 'end' ? 'end' : 'start'}>
          {c.prefix ? <TypographyMuted>{c.prefix}</TypographyMuted> : null}
          <Component
            policy={policyOf(policy)}
            variant={c.variant}
            align={c.align}
            blocked={c.blocked}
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
        </Stack>
      )}
    </VariantGrid>
  ),
  play: async ({ canvasElement, args, step }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);

    await step('Close the cell drawn open', async () => {
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
    });

    await step('The chip says where it sends, and how many steps it blocked', async () => {
      const blocked = within(canvas.getByRole('group', { name: 'Steps it blocked' }));
      const chip = blocked.getByRole('button', { name: /Policy Case analysts, 2 blocked/ });
      await expect(chip).toHaveTextContent('Cloud');
      await expect(chip).toHaveTextContent('2');
    });

    const chip = within(canvas.getByRole('group', { name: 'In the Assistant: under' })).getByRole('button', {
      name: /^Policy Case analysts:/,
    });

    await step('A click opens the definition, and Escape closes it', async () => {
      await userEvent.click(chip);
      await expect(chip).toHaveAttribute('aria-expanded', 'true');
      const dialog = await body.findByRole('dialog', { name: 'Policy Case analysts' });
      await expect(within(dialog).getByText('asks you first', { exact: false })).toBeInTheDocument();
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
    });

    await step('The link reaches onAction and closes the popover', async () => {
      await userEvent.click(chip);
      const dialog = await body.findByRole('dialog', { name: 'Policy Case analysts' });
      await userEvent.click(within(dialog).getByRole('button', { name: 'Open in Access' }));
      await expect(args.onAction).toHaveBeenCalledWith('open-policy');
      await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
    });
  },
};
