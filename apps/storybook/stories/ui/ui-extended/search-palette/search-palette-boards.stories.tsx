import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import {
  Badge,
  Button,
  PropertyList,
  PropertyRow,
  SearchPalette,
  SearchPreview,
  SearchScope,
  type SearchFilterItem,
} from '@invana/ui';
import { Circle, Database, Download, LayoutGrid, Layers, List, Lock, Send, Settings, SlidersHorizontal, Star, Flag, Plus } from 'lucide-react';

/** The palette as the canvas design draws it: the scope chip, the board's filter order, Suggested as chips. */
const FILTERS: SearchFilterItem[] = [
  { value: 'all', label: 'All' },
  { value: 'model', label: 'Models', prefix: 'm:' },
  { value: 'type', label: 'Types', prefix: 't:' },
  { value: 'property', label: 'Properties', prefix: 'p:' },
  { value: 'board', label: 'Boards', prefix: 'b:', icon: LayoutGrid },
  { value: 'graph', label: 'Graphs', prefix: 'g:' },
  { value: 'world', label: 'Worlds', prefix: 'w:' },
  { value: 'load', label: 'Loads', prefix: 'l:' },
  { value: 'view', label: 'Views', prefix: 'v:' },
  { value: 'settings', label: 'Settings', prefix: 's:' },
];

const counts = (n: Record<string, number>): SearchFilterItem[] =>
  FILTERS.map((f) => ({ ...f, count: n[f.value] ?? 0, prefix: undefined }));

const CARDS = [
  { value: 'board:hub-routes', icon: LayoutGrid, title: 'Hub routes', detail: 'Board · airways', meta: '4 min ago' },
  { value: 'model:air-travel', icon: Layers, title: 'Air travel', detail: 'Model · draft open', meta: '18 min ago' },
  { value: 'view:performance', icon: SlidersHorizontal, title: 'Performance', detail: 'airways › Health', meta: '22 min ago' },
  { value: 'type:airport', icon: Circle, color: 'var(--color-data-1)', title: 'Airport', detail: 'Node type · airways', meta: '1 h ago' },
];

const BOARDS = [
  ['Hub routes', 'airways · World default', '4m'],
  ['Ledger flows', 'finance · pinned', 'Yesterday'],
  ['Busiest airports', 'airways · World default', '2d'],
  ['Delays by hour', 'airways · World ops', '4d'],
  ['Hubs by continent', 'airways · World default', '1w'],
  ['Supplier exposure', 'finance · World risk', '2w'],
  ['Route coverage gaps', 'airways · shared with you', 'never'],
  ['Fleet age', 'airways · World default', 'Oct 12'],
];

const noop = () => {};

const meta = {
  title: 'UI/UI Extended/SearchPalette/Boards',
  parameters: { layout: 'fullscreen' },
  args: { onSelect: fn() },
} satisfies Meta<{ onSelect: () => void }>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The preview's actions as the boards draw them: the first is the default button, the rest outline; Pin is ghost. */
const actions = (...labels: React.ReactNode[]) =>
  labels.map((l, i) => (
    <Button key={i} size="sm" variant={i === 0 ? 'default' : typeof l === 'string' ? 'outline' : 'ghost'}>
      {l}
    </Button>
  ));

/** Opened, nothing typed (board sr1): scope chip, Jump back in, Suggested as chips, Pinned, Recent; the footer says where Enter goes. */
export const Opened_sr1: Story = {
  name: 'Opened / Jump back in, Suggested, Pinned, Recent (sr1)',
  render: function Render() {
    const [q, setQ] = React.useState('');
    const [kind, setKind] = React.useState('all');
    return (
      <SearchPalette
        open
        onOpenChange={noop}
        query={q}
        onQueryChange={setQ}
        placeholder="Search Invana or jump to…"
        scope={<SearchScope label="In airways" onClick={noop} />}
        filters={FILTERS}
        filter={kind}
        onFilterChange={setKind}
        cards={CARDS}
        cardsAside="1–4 while nothing is typed"
        suggested={{
          heading: 'Suggested for airways',
          items: [
            { value: 'draft', title: 'Publish 3 changes', icon: Send },
            { value: 'upload', title: 'Upload data', icon: Download },
            { value: 'failed', title: '1 load failed', icon: Flag },
            { value: 'new-graph', title: 'New Graph', icon: Plus },
          ],
        }}
        groups={[
          { heading: 'Pinned', items: [{ value: 'board:ledger', icon: LayoutGrid, title: 'Ledger flows', detail: 'Board · finance' }] },
          {
            heading: 'Recent',
            items: [
              { value: 'load:routes', icon: Download, title: 'routes-2026-11.csv', detail: 'Load · airways · settled', meta: '3h' },
              { value: 'view:guardrails', icon: Lock, title: 'Guardrails', detail: 'airways › Govern', meta: '5h' },
              { value: 'graph:finance', icon: Database, title: 'finance', detail: 'Graph · memgraph', meta: 'Yesterday' },
              { value: 'settings:connections', icon: Settings, title: 'Connections', detail: 'Settings', meta: 'Mon' },
            ],
          },
        ]}
        value="board:hub-routes"
        onSelect={fn()}
        onPin={noop}
        hints={[{ keys: ['b:'], label: 'Boards only' }]}
        preview={
          <SearchPreview
            icon={LayoutGrid}
            title="Hub routes"
            detail="Board · airways › Explore · World default"
            actions={actions('Open', 'New tab', <><Star /> Pin</>)}
          >
            <PropertyList labelWidth="auto">
              <PropertyRow label="Panels">4 · canvas, table, chart, map</PropertyRow>
              <PropertyRow label="Last filled">12:04 · read in 1.2 s</PropertyRow>
              <PropertyRow label="You opened it">4 min ago</PropertyRow>
              <PropertyRow label="Opened by">you</PropertyRow>
            </PropertyList>
          </SearchPreview>
        }
      />
    );
  },
};

/** Typed `air` (board sr2): counts in the chips, a Top hit, groups, the preview with tags and its actions at the foot. */
export const Typed_sr2: Story = {
  name: 'Typed / Top hit, groups, preview (sr2)',
  render: function Render() {
    const [q, setQ] = React.useState('air');
    const [kind, setKind] = React.useState('all');
    return (
      <SearchPalette
        open
        onOpenChange={noop}
        query={q}
        onQueryChange={setQ}
        scope={<SearchScope label="In airways" onClick={noop} />}
        filters={counts({ all: 6, model: 1, type: 2, property: 1, board: 1, graph: 1 })}
        filter={kind}
        onFilterChange={setKind}
        groups={[
          { heading: 'Top hit', items: [{ value: 'type:airport', icon: Circle, color: 'var(--color-data-1)', title: 'Airport', detail: 'Node type · airways › Air travel', top: true }] },
          {
            heading: 'Model',
            items: [
              { value: 'type:airline', icon: Circle, color: 'var(--color-data-2)', title: 'Airline', detail: 'Node type · Air travel' },
              { value: 'model:air-travel', icon: Layers, title: 'Air travel', detail: 'Model · v7 · draft open' },
              { value: 'prop:aircraft', icon: List, title: 'Route.aircraft', detail: 'Property · string' },
            ],
          },
          { heading: 'Explore', items: [{ value: 'board:busiest', icon: LayoutGrid, title: 'Busiest airports', detail: 'Board · World default', meta: 'opened 2d' }] },
          { heading: 'Graphs', items: [{ value: 'graph:airways', icon: Database, title: 'airways', detail: 'Graph · neo4j', meta: 'open' }] },
        ]}
        value="type:airport"
        onSelect={fn()}
        aside="6 shown"
        preview={
          <SearchPreview
            icon={Circle}
            color="var(--color-data-1)"
            title="Airport"
            detail="Node type · airways › Air travel · v7"
            actions={actions('Open type', 'Records', 'Show on board')}
          >
            <div className="flex gap-1.5">
              <Badge variant="soft" tone="success">Published</Badge>
              <Badge variant="outline">Key iata</Badge>
            </div>
            <PropertyList labelWidth="auto">
              <PropertyRow label="Records">3,504 · counted 2h ago</PropertyRow>
              <PropertyRow label="Properties">iata, icao, name, city</PropertyRow>
              <PropertyRow label="Out">route → Airport</PropertyRow>
              <PropertyRow label="In">contains ← Country</PropertyRow>
              <PropertyRow label="Last load">routes-2026-11.csv · settled</PropertyRow>
            </PropertyList>
          </SearchPreview>
        }
      />
    );
  },
};

/** One kind chosen (board sr3): the kind's chip in the input, a heading with its sort, and the filter-row hints in the footer. */
export const OneKind_sr3: Story = {
  name: 'One kind / Boards only (sr3)',
  render: function Render() {
    const [q, setQ] = React.useState('');
    const [kind, setKind] = React.useState('board');
    return (
      <SearchPalette
        open
        onOpenChange={noop}
        query={q}
        onQueryChange={setQ}
        placeholder="Search boards…"
        scope={<SearchScope label="All Graphs" onClick={noop} />}
        filters={FILTERS}
        filter={kind}
        onFilterChange={setKind}
        groups={[
          {
            heading: 'Your boards · most recent first',
            aside: 'Sort: Recent ▾',
            items: BOARDS.map(([title, detail, meta]) => ({ value: `board:${title}`, icon: LayoutGrid, title, detail, meta })),
          },
        ]}
        value="board:Hub routes"
        onSelect={fn()}
        aside="12 boards"
        preview={
          <SearchPreview icon={LayoutGrid} title="Hub routes" detail="Board · airways › Explore · World default" actions={actions('Open', 'New tab')}>
            <PropertyList labelWidth="auto">
              <PropertyRow label="Panels">4 · canvas, table, chart, map</PropertyRow>
              <PropertyRow label="Last filled">12:04 · read in 1.2 s</PropertyRow>
              <PropertyRow label="You opened it">4 min ago</PropertyRow>
            </PropertyList>
          </SearchPreview>
        }
      />
    );
  },
};
