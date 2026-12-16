import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import {
  ChatSession,
  SessionAccess as Component,
  type ConversationEvent,
  type ConversationSpec,
} from '@invana/assistant';
import { CONVERSATIONS, type ConversationId } from '@invana/assistant/fixtures';
import { Stack, TypographyMuted, type PolicyDefinitionData, type WorldDefinitionData } from '@invana/ui';

import CELLS_JSON from '../../../../fixtures/assistant/session-access.json';
import WORLDS_JSON from '../../../../fixtures/ui-extended/world-definition.json';
import POLICIES_JSON from '../../../../fixtures/ui-extended/policy-definition.json';
import { jsx, snippets, sourceFor, variantArg } from '../../../_story/source';
import { VariantGrid, type Variant } from '../../../_story/variant-grid';
import { CHAT_ICONS, RailPanel } from '../../chat-kit';

/** A cell names its World and policy by caption; the data is the definitions' own fixtures. */
interface AccessVariant extends Variant {
  note: string;
  /** A caption in `fixtures/ui-extended/world-definition.json`. */
  world?: string;
  /** A caption in `fixtures/ui-extended/policy-definition.json`. */
  policy?: string;
  /** Steps the policy blocked in this conversation. */
  blocked?: number;
  /** Draw it inside this conversation's `ChatSession`, from `spec.access`. */
  conversation?: ConversationId;
  /** The session's panel height, as the Studio rail it stands for. */
  panelHeight?: number;
}

const CELLS = CELLS_JSON as AccessVariant[];
// The same Worlds and policies as `WorldDefinition`'s and `PolicyDefinition`'s stories: one fixture each.
const WORLDS = WORLDS_JSON as unknown as { caption: string; world: WorldDefinitionData }[];
const POLICIES = POLICIES_JSON as unknown as { caption: string; policy: PolicyDefinitionData }[];
const worldOf = (caption?: string) => (caption ? WORLDS.find((w) => w.caption === caption)?.world : undefined);
const policyOf = (caption?: string) => (caption ? POLICIES.find((p) => p.caption === caption)?.policy : undefined);

/** The conversation the API would send, its `access` carrying the World and policy. */
function specOf(c: AccessVariant): ConversationSpec {
  const base = CONVERSATIONS[c.conversation!];
  return {
    ...base,
    access: {
      kind: 'world',
      ...base.access,
      label: worldOf(c.world)?.name ?? base.access?.label ?? '',
      world: worldOf(c.world),
      policy: policyOf(c.policy),
      blocked: c.blocked,
    },
  };
}

const NOW = Date.parse('2026-11-26T16:30:00Z');

interface Args {
  variant: string;
  /** A chip's definition link, drawn standalone. */
  onAction: (id: string) => void;
  /** Every event of the cell drawn inside a ChatSession. */
  onEvent: (event: ConversationEvent) => void;
}

const meta = {
  title: 'Assistant/Components/SessionAccess',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        language: 'tsx',
        transform: sourceFor(CELLS, (picked) =>
          snippets(
            ["import { ChatSession, SessionAccess } from '@invana/assistant';"],
            picked.map((c) =>
              c.conversation
                ? {
                    comment: c.caption,
                    data: { access: { kind: 'world', label: worldOf(c.world)?.name, world: worldOf(c.world), policy: policyOf(c.policy), blocked: c.blocked } },
                    setup:
                      '// The session draws the strip from spec.access; a chip\'s link arrives as\n// onAction({ type: "action", turn: "session", action: id }).\nconst spec = { ...conversation, access };',
                    call: jsx('ChatSession', { spec: 'spec', onAction: 'onAction' }),
                  }
                : {
                    comment: c.caption,
                    data: { world: worldOf(c.world), policy: policyOf(c.policy) },
                    setup: '// onAction(id): a definition\'s link — `open-world`, `open-policy`, …; its popover closes.',
                    call: jsx('SessionAccess', {
                      world: c.world ? 'world' : undefined,
                      policy: c.policy ? 'policy' : undefined,
                      blocked: c.blocked ? String(c.blocked) : undefined,
                      onAction: 'onAction',
                    }),
                  },
            ),
          ),
        ),
      },
    },
  },
  args: { variant: 'All', onAction: fn(), onEvent: fn() },
  argTypes: { variant: variantArg(CELLS) },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

/**
 * Where the Assistant reads, as one line under its header: **Reads in** 🧭 World **under**
 * 🛡 Policy. The World is scope (what a read is about), the policy disclosure (what may leave,
 * and to whom): two chips, each opening its own read-only definition, never repeating the
 * other's facts. It draws only what it is given — a World alone ends the line. `ChatSession`
 * draws it from `spec.access.world` / `.policy` / `.blocked`, and its header then stops naming
 * the World. Data: `fixtures/assistant/session-access.json`, naming cases of
 * `world-definition.json` and `policy-definition.json`.
 */
export const SessionAccess: Story = {
  render: ({ variant, onAction, onEvent }) => (
    <VariantGrid variants={CELLS} variant={variant}>
      {(c, log) => (
        <Stack gap="sm">
          <TypographyMuted>{c.note}</TypographyMuted>
          {c.conversation ? (
            <RailPanel height={c.panelHeight}>
              <ChatSession
                spec={specOf(c)}
                icons={CHAT_ICONS}
                now={NOW}
                onEvent={(event) => {
                  onEvent(event);
                  log('onEvent', event);
                }}
              />
            </RailPanel>
          ) : (
            <Component
              world={worldOf(c.world)}
              policy={policyOf(c.policy)}
              blocked={c.blocked}
              onAction={(id) => {
                onAction(id);
                log('onAction', id);
              }}
            />
          )}
        </Stack>
      )}
    </VariantGrid>
  ),
  play: async ({ canvasElement, args, step }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const cell = (caption: string) => within(canvas.getByRole('group', { name: caption }));

    await step('A World alone ends the line: no "under"', async () => {
      const line = cell('World only');
      await expect(line.getByText('Reads in')).toBeInTheDocument();
      await expect(line.getByRole('button', { name: /^World EU · H1 2026:/ })).toBeInTheDocument();
      await expect(line.queryByText(/^under$/i)).toBeNull();
      await expect(line.queryByRole('button', { name: /^Policy / })).toBeNull();
    });

    const both = cell('World and policy');

    await step('The World chip opens its definition, and Escape closes it', async () => {
      const chip = both.getByRole('button', { name: /^World EU · H1 2026:/ });
      await userEvent.click(chip);
      await expect(chip).toHaveAttribute('aria-expanded', 'true');
      await body.findByRole('dialog', { name: 'World EU · H1 2026' });
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
    });

    await step('The policy chip opens its definition, and Escape closes it', async () => {
      const chip = both.getByRole('button', { name: /^Policy Case analysts:/ });
      await userEvent.click(chip);
      await expect(chip).toHaveAttribute('aria-expanded', 'true');
      await body.findByRole('dialog', { name: 'Policy Case analysts' });
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
    });

    await step('A link reaches onAction and closes the popover', async () => {
      await userEvent.click(both.getByRole('button', { name: /^World EU · H1 2026:/ }));
      const dialog = await body.findByRole('dialog', { name: 'World EU · H1 2026' });
      await userEvent.click(within(dialog).getByRole('button', { name: 'Open this World in Model' }));
      await expect(args.onAction).toHaveBeenCalledWith('open-world');
      await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
      await expect(both.getByRole('list', { name: 'Events' })).toHaveTextContent('"open-world"');
    });

    const session = cell('In a ChatSession');

    await step('In a session the header no longer names the World; the strip does', async () => {
      const header = canvas.getByRole('group', { name: 'In a ChatSession' }).querySelector('header');
      await expect(header).not.toBeNull();
      await expect(header!.textContent).not.toContain('World ·');
      await expect(session.getByText('Reads in')).toBeInTheDocument();
    });

    await step('A link in the session is an action event on turn "session"', async () => {
      await userEvent.click(session.getByRole('button', { name: /^Policy Case analysts:/ }));
      const dialog = await body.findByRole('dialog', { name: 'Policy Case analysts' });
      await userEvent.click(within(dialog).getByRole('button', { name: 'Open in Access' }));
      await expect(args.onEvent).toHaveBeenCalledWith({ type: 'action', turn: 'session', action: 'open-policy' });
      await waitFor(() => expect(body.queryByRole('dialog')).toBeNull());
    });
  },
};
