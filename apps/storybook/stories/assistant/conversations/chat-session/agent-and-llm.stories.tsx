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
  title: 'Assistant/Conversations/ChatSession/Agent And LLM',
  parameters: { layout: 'padded' },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

/**
 * The agent owns its LLM, so the composer offers the **agent** and only shows
 * what it runs on: the LLM's name in mono, a dot for where it sends
 * (amber Cloud, green Private). Picking another agent sends `setting`;
 * clicking the LLM sends `readout`, for the host to open the agent's LLM and
 * limits. Drawn at the panel's 400px.
 */
export const AgentAndLLM: Story = {
  args: { onEvent: fn() },
  render: (args) => (
    <div className="border border-border" style={{ width: 400, height: 520 }}>
      <ChatSessionView
        spec={{ ...(forked as ConversationSpec), composer: AGENT_COMPOSER }}
        icons={CHAT_ICONS}
        onEvent={args.onEvent}
      />
    </div>
  ),
  play: async ({ canvasElement, args, step }) => {
    const c = within(canvasElement);
    await step('The composer says the agent, and the LLM it runs on', async () => {
      await expect(c.getByRole('button', { name: 'Agent' })).toHaveTextContent('Explore');
      await expect(c.getByRole('button', { name: "The agent's LLM, change it on the agent" })).toHaveTextContent(
        'claude-sonnet-5-5',
      );
      await expect(c.getByRole('img', { name: 'Cloud' })).toBeInTheDocument();
    });
    await step('The LLM is not a pick: a click reports where to change it', async () => {
      await userEvent.click(c.getByRole('button', { name: "The agent's LLM, change it on the agent" }));
      await expect(args.onEvent).toHaveBeenCalledWith({ type: 'readout', id: 'llm' });
    });
    await step('Send is an icon at the end of that row', async () => {
      await expect(c.getByRole('button', { name: 'Send' })).not.toHaveTextContent('Send');
    });
  },
};
