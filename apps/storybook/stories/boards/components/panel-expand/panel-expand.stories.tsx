import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Board, usePanelExpand, type BoardSpec, type PanelRendererProps } from '@invana/boards';
import { Button } from '@invana/ui';

/**
 * `expandable` puts a `Maximise` button at the right of a panel's header. It grows the whole
 * panel (header, body and footer) to the whole screen, or the window where the browser refuses
 * full screen (as inside this Storybook frame), and `Restore` or Esc puts it back. Menus,
 * popovers and dialogs opened inside it mount inside it, so they show in full screen too.
 *
 * Only its size changes. The renderer is never remounted, so what a person did in it is still
 * there: a moved node, a sorted column, a picked bar. A renderer can default its kind to
 * expandable (`Renderer.expandable = true`, as a canvas does), and reads
 * `usePanelExpand().expanded` to draw more of itself once it is out.
 */
function CanvasLikePanel({ panel }: PanelRendererProps) {
  const { expanded } = usePanelExpand();
  const [moved, setMoved] = React.useState(0);
  return (
    <div className="flex min-h-40 flex-1 flex-col items-start gap-2 text-sm text-muted-foreground">
      <Button variant="outline" size="xs" onClick={() => setMoved((n) => n + 1)}>
        Move a node
      </Button>
      <span>
        {panel.id}: {moved} moved, {expanded ? 'maximised' : 'on the board'}
      </span>
    </div>
  );
}
CanvasLikePanel.expandable = true;

const SPEC: BoardSpec<{ 'canvas-like': Record<string, never> }> = {
  header: { crumbs: ['Busiest airports'] },
  rows: [
    {
      panels: [
        { id: 'graph', kind: 'canvas-like', title: 'Routes graph', footer: '10:42 · Default · 12 ms', options: {} },
        {
          id: 'airports',
          kind: 'table',
          title: 'Airports',
          expandable: true,
          footer: '10:42 · Default · 38 ms',
          options: {
            columns: [
              { key: 'code', label: 'Code', mono: true },
              { key: 'name', label: 'Airport' },
              { key: 'routes', label: 'Routes', align: 'right' },
            ],
            rows: [
              { code: 'ATL', name: 'Hartsfield–Jackson', routes: 915 },
              { code: 'FRA', name: 'Frankfurt', routes: 716 },
              { code: 'DXB', name: 'Dubai Intl', routes: 664 },
              { code: 'LHR', name: 'Heathrow', routes: 620 },
            ],
          },
        },
      ],
    },
    {
      panels: [
        {
          id: 'routes',
          kind: 'bars',
          title: 'Routes by country',
          expandable: true,
          footer: '10:42 · Default · 61 ms',
          options: { groups: ['US', 'CN', 'DE', 'GB'], series: [{ name: 'routes', values: [12118, 6624, 4430, 3702] }] },
        },
        {
          id: 'fixed',
          kind: 'text',
          title: 'Not expandable',
          options: { text: 'No Maximise: this panel sets no `expandable` and its kind has no default.' },
        },
      ],
    },
  ],
};

const meta = {
  title: 'Boards/Components/PanelExpand',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const PanelExpand: Story = {
  render: () => (
    <div className="h-dvh w-dvw">
      <Board spec={SPEC} registry={{ 'canvas-like': CanvasLikePanel }} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // The canvas kind defaults on, the table and chart opt in, the text panel has no button.
    await expect(canvas.getAllByRole('button', { name: 'Maximise' })).toHaveLength(3);

    // State made on the board survives maximise and restore.
    await userEvent.click(canvas.getByRole('button', { name: 'Move a node' }));
    await userEvent.click(canvas.getAllByRole('button', { name: 'Maximise' })[0]);
    const dialog = canvas.getByRole('dialog', { name: 'Routes graph' });
    await expect(dialog).toHaveTextContent('graph: 1 moved, maximised');
    await expect(dialog).toHaveTextContent('10:42 · Default · 12 ms');
    const box = dialog.getBoundingClientRect();
    await expect([box.width, box.height]).toEqual([window.innerWidth, window.innerHeight]);

    // Esc puts it back, still moved, and focus returns to its button.
    await userEvent.keyboard('{Escape}');
    await expect(canvas.queryByRole('dialog')).toBeNull();
    await expect(canvas.getByText('graph: 1 moved, on the board')).toBeInTheDocument();
    await expect(document.activeElement).toBe(canvas.getAllByRole('button', { name: 'Maximise' })[0]);
  },
};
