import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { ChatSession as ChatSessionView, type ConversationEvent, type ConversationSpec } from '@invana/assistant';

import forked from '../../../../fixtures/assistant/forked-conversation.json';
import agentComposer from '../../../../fixtures/assistant/agent-composer.json';
import { CHAT_ICONS } from '../../chat-kit';

/** The panel's composer when the agent owns its LLM: who you talk to, and what it runs on. */
const AGENT_COMPOSER = agentComposer as ConversationSpec['composer'];

const HIDDEN: NonNullable<ConversationSpec['composer']>['alerts'] = [
  {
    tone: 'error',
    title: "Claude can't reach Landscape.",
    cause: 'Cloud safe, the cap on rrmerugu-api-key, does not include it.',
    actions: [
      { id: 'fix', label: 'Fix: add Landscape at Metadata only' },
      { id: 'open-policy', label: 'Open policy' },
      { id: 'change-llm', label: 'Change the LLM' },
    ],
    code: 'access.hidden · cap',
  },
];

type Args = { onEvent: (event: ConversationEvent) => void };

const meta = {
  title: 'Assistant/Conversations/ChatSession/Alerts',
  parameters: { layout: 'padded' },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

/**
 * A problem the person must fix before the assistant can do what they ask — a model its LLM's cap
 * leaves out — sits above the prompt, loud, until the host takes it away: `composer.alerts`, drawn
 * as the `alert` block. The prompt stays usable; each action is sent as an `action` whose `turn`
 * is `composer`.
 */
export const Alerts: Story = {
  args: { onEvent: fn() },
  render: (args) => (
    <div className="border border-border" style={{ width: 400, height: 620 }}>
      <ChatSessionView
        spec={{ ...(forked as ConversationSpec), composer: { ...AGENT_COMPOSER, alerts: HIDDEN } }}
        icons={CHAT_ICONS}
        onEvent={args.onEvent}
      />
    </div>
  ),
  play: async ({ canvasElement, args, step }) => {
    const c = within(canvasElement);
    await step('The alert names what is hidden, and the prompt stays usable', async () => {
      await expect(c.getByRole('alert')).toHaveTextContent("Claude can't reach Landscape.");
      await expect(c.getByRole('textbox', { name: 'Ask the assistant' })).toBeEnabled();
    });
    await step('Fix is sent as the composer’s action', async () => {
      await userEvent.click(c.getByRole('button', { name: 'Fix: add Landscape at Metadata only' }));
      await expect(args.onEvent).toHaveBeenCalledWith({ type: 'action', turn: 'composer', action: 'fix' });
    });
  },
};
