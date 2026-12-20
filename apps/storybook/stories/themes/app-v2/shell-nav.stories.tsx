import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { NavVertical, type NavVerticalGroup, type NavVerticalItem } from '@invana/ui';
import {
  Database,
  Gauge,
  History,
  LayoutGrid,
  LayoutDashboard,
  Lock,
  Activity,
  Compass,
  Network,
  Table2,
  Upload,
} from 'lucide-react';
import { RAIL_TOGGLE } from '../../_story/rail-toggle';

const meta: Meta<typeof NavVertical> = {
  title: 'Themes/AppV2/Shell Nav',
  component: NavVertical,
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj<typeof meta>;


/** The account row's avatar, drawn as the row's icon. */
const Avatar: React.ElementType = () => (
  <span aria-hidden className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold">
    P
  </span>
);

const MODEL_GROUPS: NavVerticalGroup[] = [
  {
    label: 'Model',
    items: [
      { key: 'global', name: 'Global model', icon: Network, count: 4, countTone: 'muted' },
      { key: 'history', name: 'History', icon: History },
    ],
  },
  {
    label: 'Data',
    items: [
      { key: 'records', name: 'Records', icon: Table2, count: '13 types' },
      { key: 'loads', name: 'Loads', icon: Upload, count: 11, dotTone: 'info' },
      { key: 'worlds', name: 'Worlds', icon: Compass, count: 2 },
    ],
  },
  {
    label: 'Health',
    items: [
      { key: 'overview', name: 'Overview', icon: LayoutDashboard },
      { key: 'database', name: 'Database', icon: Database, count: '15 drift', countTone: 'warning' },
      { key: 'usage', name: 'Usage', icon: Activity, count: '4,812' },
      { key: 'performance', name: 'Performance', icon: Gauge, count: '2 slow', countTone: 'warning' },
    ],
  },
];

const EXPLORE_GROUPS: NavVerticalGroup[] = [
  { label: 'Explore', items: [{ key: 'board', name: 'Boards', icon: LayoutGrid }] },
];

const FOOT: NavVerticalItem[] = [
  { key: 'access', name: 'Access', icon: Lock, count: 2 },
  { key: 'account', name: 'Priya Shah', icon: Avatar, className: 'px-1' },
];

function Rail({ groups, activeKey, expanded }: { groups: NavVerticalGroup[]; activeKey: string; expanded: boolean }) {
  const [open, setOpen] = React.useState(expanded);
  return (
    <div className="flex h-[1009px] bg-background">
      <NavVertical
        className="border-r bg-chrome"
        groups={groups}
        activeKey={activeKey}
        expanded={open}
        onExpandedChange={setOpen}
        bottomNavItems={FOOT}
        toggle={{ ...RAIL_TOGGLE, shortcut: '⌘B' }}
      />
    </div>
  );
}

/** ShellNav · Model, open: 220px, 30px rows, 11px muted group labels, counts, the foot with Access / account / Collapse. */
export const ModelOpen: Story = {
  name: 'Model / open (ShellNav)',
  render: () => <Rail groups={MODEL_GROUPS} activeKey="global" expanded />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('4,812')).toBeInTheDocument();
    await expect(canvas.getByText('⌘B')).toBeInTheDocument();
  },
};

/** ShellNav · Model, folded: the 56px icon rail; a toned count is a dot on the icon, a muted one is dropped. */
export const ModelFolded: Story = {
  name: 'Model / folded (ShellNav)',
  render: () => <Rail groups={MODEL_GROUPS} activeKey="global" expanded={false} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByText('4,812')).not.toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: 'Expand' })).toBeInTheDocument();
  },
};

/** ShellNav · Explore, open: one group, one view. */
export const ExploreOpen: Story = {
  name: 'Explore / open (ShellNav)',
  render: () => <Rail groups={EXPLORE_GROUPS} activeKey="board" expanded />,
};

/** ShellNav · Explore, folded. */
export const ExploreFolded: Story = {
  name: 'Explore / folded (ShellNav)',
  render: () => <Rail groups={EXPLORE_GROUPS} activeKey="board" expanded={false} />,
};
