import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SlidersHorizontal } from 'lucide-react';
import { expect, userEvent, within } from 'storybook/test';
import { Board, PanelHeaderActions, usePanelHeader, type BoardSpec, type PanelRendererProps } from '@invana/boards';
import { Button } from '@invana/ui';

/**
 * A panel's renderer puts its own icon actions in the panel's header, with
 * `<PanelHeaderActions>` — a canvas panel's `Controls`. They sit at the right
 * of the label bar, after the spec's `actions` and before the board's own
 * `Maximise`, and keep the renderer's own state (the toggle below is the
 * renderer's, not the spec's).
 *
 * A panel with no `title` has no label bar. `usePanelHeader().hasHeader` says so
 * on the first render, and the renderer draws the same buttons in its body.
 */
function CanvasLikePanel({ panel }: PanelRendererProps) {
  const { hasHeader } = usePanelHeader();
  const [on, setOn] = React.useState(false);
  const actions = (
    <>
      <Button variant="ghost" size="icon-xs" aria-label="Controls" aria-pressed={on} onClick={() => setOn((v) => !v)}>
        <SlidersHorizontal />
      </Button>
    </>
  );
  return (
    <div className="flex h-40 flex-col gap-2 text-sm text-muted-foreground">
      {hasHeader ? <PanelHeaderActions>{actions}</PanelHeaderActions> : <div className="flex justify-end">{actions}</div>}
      <span>
        {panel.id}: controls {on ? 'on' : 'off'}
      </span>
    </div>
  );
}

const SPEC: BoardSpec<{ 'canvas-like': Record<string, never> }> = {
  header: { crumbs: ['Busiest airports in Europe'] },
  rows: [
    {
      panels: [
        { id: 'with-title', kind: 'canvas-like', title: 'The ten and the routes between them', aside: '10 nodes', options: {} },
        { id: 'no-title', kind: 'canvas-like', options: {} },
      ],
    },
  ],
};

const meta = {
  title: 'Boards/Components/PanelHeaderActions',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const PanelHeaderActionsStory: Story = {
  name: 'PanelHeaderActions',
  render: () => (
    <div className="h-dvh w-dvw">
      <Board spec={SPEC} registry={{ 'canvas-like': CanvasLikePanel }} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const header = canvas.getByText('The ten and the routes between them').closest('div');
    // The titled panel's buttons are in its header, not its body.
    const [first] = canvas.getAllByRole('button', { name: 'Controls' });
    await expect(header).toContainElement(first);
    // They drive the renderer's own state.
    await userEvent.click(first);
    await expect(canvas.getByText('with-title: controls on')).toBeInTheDocument();
    // The untitled panel has no bar, so its buttons are in its body.
    await expect(canvas.getAllByRole('button', { name: 'Controls' })).toHaveLength(2);
  },
};
