import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { ChatSession as ChatSessionView, type ConversationEvent, type ConversationSpec } from '@invana/assistant';

import forked from '../../../../fixtures/assistant/forked-conversation.json';
import { CHAT_ICONS } from '../../chat-kit';

type Args = { onEvent: (event: ConversationEvent) => void };

const meta = {
  title: 'Assistant/Conversations/ChatSession/Forked',
  parameters: { layout: 'padded' },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

/**
 * A forked conversation: the turns it carries on from sit above a **note**, a
 * line across the thread that is nobody's turn, and its own turns follow. The
 * note's link sends `{ type: "action", turn, action }`; here, opening the board
 * it was forked from. A note with no action is words alone, as for turns that
 * were cleared.
 */
export const Forked: Story = {
  args: { onEvent: fn() },
  render: (args) => (
    <div className="border border-border" style={{ width: 640, height: 640 }}>
      <ChatSessionView
        spec={forked as ConversationSpec}
        icons={CHAT_ICONS}
        // Offered, not urged: Fork from here shows while an answer is hovered or focused.
        actions={[{ id: 'fork-here', label: 'Fork from here', icon: '⑂', reveal: 'hover' }, 'copy']}
        onEvent={args.onEvent}
      />
    </div>
  ),
  play: async ({ canvasElement, args, step }) => {
    const c = within(canvasElement);
    await step('The note runs across the thread between the parent\'s turns and the fork\'s', async () => {
      await expect(c.getByRole('separator')).toHaveTextContent('Forked after turn 1 from Busiest airports in Europe');
    });
    await step('Its link reports the action with the note\'s turn', async () => {
      await userEvent.click(c.getByRole('button', { name: 'Busiest airports in Europe' }));
      await expect(args.onEvent).toHaveBeenCalledWith({ type: 'action', turn: 'fork', action: 'open-parent' });
    });
    await step('A hover action takes no room until its answer is hovered or focused, then reports its turn', async () => {
      await expect(c.queryByRole('button', { name: 'Fork from here' })).not.toBeInTheDocument();
      // Focus inside the answer shows it as hovering does, and is what a keyboard reaches it by.
      c.getAllByRole('button', { name: 'Copy' })[0]!.focus();
      const fork = await c.findByRole('button', { name: 'Fork from here' });
      await userEvent.click(fork);
      await expect(args.onEvent).toHaveBeenCalledWith({ type: 'action', turn: 'a1', action: 'fork-here' });
    });
  },
};
