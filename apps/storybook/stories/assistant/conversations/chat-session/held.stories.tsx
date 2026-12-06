import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { ChatSession as ChatSessionView, type ConversationEvent, type ConversationSpec } from '@invana/assistant';

import forked from '../../../../fixtures/assistant/forked-conversation.json';
import agentComposer from '../../../../fixtures/assistant/agent-composer.json';
import { CHAT_ICONS } from '../../chat-kit';

/** The panel's composer when the agent owns its LLM: who you talk to, and what it runs on. */
const AGENT_COMPOSER = agentComposer as ConversationSpec['composer'];

type Args = { onEvent: (event: ConversationEvent) => void };

const meta = {
  title: 'Assistant/Conversations/ChatSession/Held',
  parameters: { layout: 'padded' },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

/**
 * A turn held on the person — a tool call its job sets to **Ask** — holds the
 * composer: `composer.held` is the reason, shown beside **Stop**. The prompt
 * cannot be sent and the controls are fixed until the host clears it; **Stop**
 * sends `stop` to end the turn.
 */
export const Held: Story = {
  args: { onEvent: fn() },
  render: (args) => (
    <div className="border border-border" style={{ width: 400, height: 520 }}>
      <ChatSessionView
        spec={{ ...(forked as ConversationSpec), composer: { ...AGENT_COMPOSER, held: 'Waiting for your approval' } }}
        icons={CHAT_ICONS}
        onEvent={args.onEvent}
      />
    </div>
  ),
  play: async ({ canvasElement, args, step }) => {
    const c = within(canvasElement);
    await step('The composer says why it is held, and offers Stop, not Send', async () => {
      await expect(c.getByRole('status')).toHaveTextContent('Waiting for your approval');
      await expect(c.queryByRole('button', { name: 'Send' })).toBeNull();
      await expect(c.getByRole('button', { name: 'Agent' })).toBeDisabled();
    });
    await step('Enter sends nothing while held', async () => {
      await userEvent.type(c.getByRole('textbox', { name: 'Ask the assistant' }), 'and Leith?{Enter}');
      await expect(args.onEvent).not.toHaveBeenCalledWith(expect.objectContaining({ type: 'prompt' }));
    });
    await step('Stop ends the turn', async () => {
      await userEvent.click(c.getByRole('button', { name: 'Stop' }));
      await expect(args.onEvent).toHaveBeenCalledWith({ type: 'stop' });
    });
  },
};
