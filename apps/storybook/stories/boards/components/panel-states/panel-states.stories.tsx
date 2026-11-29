import type { Meta, StoryObj } from '@storybook/react-vite';
import { Info } from 'lucide-react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Board, type BoardSpec } from '@invana/boards';

/**
 * What a panel says about itself, beside its data:
 *
 * - `footer` — one muted line under it: when its data was read, where, how long.
 * - `footerActions` — what that line opens, at its right: `Read from`, where the data came from.
 * - `footerWarning` — a warning about what it read, in the warning tone: `reads Tmp_Route, deprecated`.
 * - `mark` — `added` or `changed`: a follow-up just put it there or rewrote it. A chip in the
 *   header and an accent edge, until the host clears it.
 * - `reading` — its data is on its way: skeleton lines, and no renderer mounted yet. In a `fill`
 *   row the skeleton takes the row's height.
 */
const SPEC: BoardSpec = {
  header: { crumbs: ['Busiest airports in Europe'] },
  rows: [
    {
      panels: [
        {
          id: 'read',
          kind: 'text',
          title: 'What it shows',
          footer: '10:42 · EU · H1 2026 · 41 ms',
          footerActions: [{ id: 'read-from', label: 'Read from', icon: 'info' }],
          options: { text: 'Istanbul has the most routes out of any airport in this World.' },
        },
        {
          id: 'added',
          kind: 'text',
          title: 'Routes out of DUB by country',
          mark: 'added',
          footer: '10:44 · EU · H1 2026 · 38 ms',
          options: { text: 'A follow-up added this panel.' },
        },
        {
          id: 'changed',
          kind: 'text',
          title: 'What it shows, rewritten',
          mark: 'changed',
          footer: '10:44 · EU · H1 2026 · 12 ms',
          options: { text: 'A follow-up changed this panel.' },
        },
        {
          id: 'deprecated',
          kind: 'text',
          title: 'Routes through Tmp_Route',
          footer: '10:52 · EU · H1 2026 · 8.9 ms',
          footerWarning: 'reads Tmp_Route, deprecated',
          footerActions: [{ id: 'read-from', label: 'Read from', icon: 'info' }],
          options: { text: '412 routes.' },
        },
      ],
    },
    {
      panels: [
        { id: 'reading', kind: 'text', title: 'Most routes out', reading: true, footer: 'Reading…', options: { text: '' } },
      ],
    },
    {
      fill: true,
      panels: [
        { id: 'reading-fill', kind: 'text', title: 'The ten and the routes between them', reading: true, footer: 'Reading…', options: { text: '' } },
      ],
    },
  ],
};

const meta = {
  title: 'Boards/Components/PanelStates',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const onAction = fn();

export const PanelStates: Story = {
  render: () => (
    <div className="h-dvh w-dvw">
      <Board spec={SPEC} icons={{ info: Info }} onAction={onAction} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('10:42 · EU · H1 2026 · 41 ms')).toBeInTheDocument();
    // A footer action dispatches with the panel it sits under.
    await userEvent.click(canvas.getAllByRole('button', { name: 'Read from' })[0]);
    await expect(onAction).toHaveBeenCalledWith('read-from', { panelId: 'read' });
    // A footer warning says what was read, beside the line, and stops nothing.
    await expect(canvas.getByRole('status')).toHaveTextContent('reads Tmp_Route, deprecated');
    await expect(canvas.getByText('Added')).toBeInTheDocument();
    await expect(canvas.getByText('Changed')).toBeInTheDocument();
    // A reading panel mounts no renderer: its text never appears, its skeleton does.
    await expect(canvas.getAllByLabelText('Reading')).toHaveLength(2);
  },
};
