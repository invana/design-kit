import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { PolicyDefinition as Component, Stack, TypographyMuted, type PolicyDefinitionData } from '@invana/ui';

import VARIANTS_JSON from '../../../../fixtures/ui-extended/policy-definition.json';
import { json, snippets, sourceFor, variantArg } from '../../../_story/source';
import { VariantGrid, type Variant } from '../../../_story/variant-grid';

/** One case of a policy, as the design canvas's "every case" sheet lists them. */
interface PolicyVariant extends Variant {
  /** What makes this case, under its caption. */
  note: string;
  policy: PolicyDefinitionData;
}

// JSON widens the literal unions (`level`, `kind`, `state`); the shapes are the component's own.
const VARIANTS = VARIANTS_JSON as unknown as PolicyVariant[];

interface Args {
  variant: string;
  onAction: (id: string) => void;
}

const meta = {
  title: 'UI/UI Extended/PolicyDefinition',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        language: 'tsx',
        transform: sourceFor(VARIANTS, (picked) =>
          snippets(
            ["import { PolicyDefinition } from '@invana/ui';"],
            picked.map((v) => ({
              comment: v.caption,
              data: { policy: v.policy },
              setup: `// onAction(${json(v.policy.action?.id)}): open the policy in Access.`,
              call: '<PolicyDefinition {...policy} onAction={onAction} />',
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
 * What a policy lets the assistant read, call and send — disclosure, never the World's scope — as
 * the card its chip opens: name and tags, a state that stops the assistant first, then a row for
 * each thing the policy uses (each model's level, which records, files, tools, where it sends and
 * the cap there) and a link to Access. A run's refusal is the conversation's, not drawn here. Every
 * case from the design canvas, one per cell. Data: `fixtures/ui-extended/policy-definition.json`.
 */
export const PolicyDefinition: Story = {
  render: ({ variant, onAction }) => (
    <VariantGrid variants={VARIANTS} variant={variant}>
      {(v, log) => (
        <Stack gap="sm">
          <TypographyMuted>{v.note}</TypographyMuted>
          <Component
            {...v.policy}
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

    await step('A row the policy does not use is absent', async () => {
      const shared = cell('Shared');
      await expect(shared.getByText('Reads')).toBeInTheDocument();
      for (const row of ['Files', 'Records', 'Lowered', 'Graphs']) await expect(shared.queryByText(row)).toBeNull();
    });

    await step("A policy shows disclosure only: no World's scope", async () => {
      for (const row of ['Sees', 'Leaves out', 'Where', 'Time', 'Place'])
        await expect(cell('Job').queryByText(row)).toBeNull();
    });

    await step('A state that stops the assistant comes first', async () => {
      const none = cell('Sees nothing');
      const warning = none.getByRole('alert');
      await expect(warning).toHaveTextContent('Sees nothing.');
      const reads = none.getByText('Reads');
      await expect(warning.compareDocumentPosition(reads) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });

    await step('When the cap lowers the job, both sides show', async () => {
      const lowers = cell('The cap lowers it');
      await expect(lowers.getByRole('note')).toHaveTextContent('The cap lowers this.');
      await expect(lowers.getByText('Readable')).toBeInTheDocument();
      await expect(lowers.getByText('Metadata only')).toBeInTheDocument();
    });

    await step('Which records are counted per type', async () => {
      await expect(cell('Which records').getByText('1,902 of 1,940', { exact: false })).toBeInTheDocument();
    });

    await step('The link reaches onAction', async () => {
      await userEvent.click(cell('No cap where it sends').getByRole('button', { name: 'Attach a cap in Access' }));
      await expect(args.onAction).toHaveBeenCalledWith('attach-cap');
    });
  },
};
