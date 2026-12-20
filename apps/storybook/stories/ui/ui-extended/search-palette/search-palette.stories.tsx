import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import {
  Button,
  PropertyList,
  PropertyRow,
  SearchPalette as Component,
  SearchPreview,
  type SearchCard,
  type SearchFilterItem,
} from '@invana/ui';
import { Circle, Database, Download, Flag, Layers, LayoutGrid, List, Lock, Send, Settings, SlidersHorizontal } from 'lucide-react';

import FIXTURE from '../../../../fixtures/ui-extended/search-dialog.json';
import { snippets, sourceFor, variantArg } from '../../../_story/source';
import { VariantGrid, type Log, type Variant } from '../../../_story/variant-grid';

/** Icons by the name the fixture gives them. */
const ICONS: Record<string, React.ElementType> = {
  Circle, Database, Download, Flag, Layers, LayoutGrid, List, Lock, Send, Settings, SlidersHorizontal,
};

interface Source {
  query: string;
  filter: string;
  filters: SearchFilterItem[];
  cards: (Omit<SearchCard, 'icon'> & { icon: string })[];
  groups: { heading: string; items: { value: string; icon: string; color?: string; title: string; detail?: string; meta?: string; top?: boolean }[] }[];
  preview: { icon: string; color?: string; title: string; detail: string; facts: [string, string][] };
  aside?: string;
}
const SOURCES = FIXTURE as unknown as Source[];

/** A variant: which fixture it draws, and which features the host switches on. */
interface PaletteVariant extends Variant {
  trigger: string;
  from: number;
  /** Passes `onPin`. */
  pin: boolean;
  /** Passes no filters, so there are no tabs. */
  filters: boolean;
  /** Passes the cards. */
  cards: boolean;
}

const VARIANTS: PaletteVariant[] = [
  { caption: 'Everything on · Tab, 1–4, ← →, ⌘↵, ⌘D, b:', trigger: 'Open everything on', from: 0, pin: true, filters: true, cards: true },
  { caption: 'No onPin · ⌘D and its hint are gone', trigger: 'Open without onPin', from: 0, pin: false, filters: true, cards: true },
  { caption: 'No cards · 1–4 and ← → are gone', trigger: 'Open without cards', from: 1, pin: true, filters: true, cards: false },
  { caption: 'No filters · Tab and b: are gone', trigger: 'Open without filters', from: 0, pin: true, filters: false, cards: true },
];

interface Args {
  variant: string;
  onSelect: (value: string, how: { newTab: boolean }) => void;
  onPin: (value: string) => void;
  onFilter: (value: string) => void;
}

const meta = {
  title: 'UI/UI Extended/SearchPalette',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        language: 'tsx',
        transform: sourceFor(VARIANTS, (picked) =>
          snippets(
            ["import { SearchPalette, SearchPreview } from '@invana/ui';"],
            picked.map((v) => ({
              comment: v.caption,
              setup: '// The host fetches, ranks and counts; the palette owns every key and writes its footer.',
              call: [
                '<SearchPalette',
                '  open={open} onOpenChange={setOpen}',
                '  query={q} onQueryChange={setQ}',
                v.filters ? '  filters={filters} filter={kind} onFilterChange={setKind}' : '  filters={[]} filter="all" onFilterChange={setKind}',
                v.cards ? '  cards={recent}' : null,
                '  groups={groups} preview={<SearchPreview … />}',
                '  onSelect={(value, { newTab }) => go(value, newTab)}',
                v.pin ? '  onPin={pin}' : null,
                '/>',
              ]
                .filter(Boolean)
                .join('\n'),
            })),
          ),
        ),
      },
    },
  },
  args: { variant: 'All', onSelect: fn(), onPin: fn(), onFilter: fn() },
  argTypes: { variant: variantArg(VARIANTS) },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

function Live({ v, args, log }: { v: PaletteVariant; args: Args; log: Log }) {
  const s = SOURCES[v.from];
  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState(s.query);
  const [kind, setKind] = React.useState(s.filter);
  const PreviewIcon = ICONS[s.preview.icon];
  return (
    <>
      <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
        {v.trigger}
      </Button>
      <Component
        open={open}
        onOpenChange={setOpen}
        query={q}
        onQueryChange={setQ}
        placeholder="Search Invana or jump to…"
        filters={v.filters ? s.filters.map((f) => ({ ...f, icon: ICONS[f.value] })) : []}
        filter={kind}
        onFilterChange={(value) => {
          args.onFilter(value);
          log('onFilter', value);
          setKind(value);
        }}
        cards={v.cards ? s.cards.map((c) => ({ ...c, icon: ICONS[c.icon], shortcut: undefined })) : []}
        groups={[
          ...s.groups.map((g) => ({ ...g, items: g.items.map((r) => ({ ...r, icon: ICONS[r.icon] })) })),
          ...(v.cards ? [] : [{ heading: 'Archived', items: [], note: 'Nothing archived yet.' }]),
        ]}
        onSelect={(value, how) => {
          args.onSelect(value, how);
          log('onSelect', how.newTab ? `${value} (new tab)` : value);
          setOpen(false);
        }}
        onPin={
          v.pin
            ? (value) => {
                args.onPin(value);
                log('onPin', value);
              }
            : undefined
        }
        hints={[{ keys: ['b:'], label: 'Boards only' }]}
        aside={s.aside}
        preview={
          <SearchPreview icon={PreviewIcon} color={s.preview.color} title={s.preview.title} detail={s.preview.detail}>
            <PropertyList labelWidth="auto">
              {s.preview.facts.map(([label, value]) => (
                <PropertyRow key={label} label={label}>
                  {value}
                </PropertyRow>
              ))}
            </PropertyList>
          </SearchPreview>
        }
      />
    </>
  );
}

/**
 * The search sheet with its shortcuts, built on the plain `SearchDialog` pieces. The host passes
 * data and callbacks; the palette owns every key and writes its footer from what is switched on:
 * leave out `onPin`, the cards or the filters and their keys and hints go with them.
 */
export const SearchPalette: Story = {
  render: (args) => (
    <VariantGrid variants={VARIANTS} variant={args.variant}>
      {(v, log) => <Live v={v} args={args} log={log} />}
    </VariantGrid>
  ),
  play: async ({ canvasElement, args, step }) => {
    const page = within(canvasElement.ownerDocument.body);
    const mocks = [args.onSelect, args.onPin, args.onFilter] as ReturnType<typeof fn>[];
    const open = async (i: number) => {
      mocks.forEach((m) => m.mockClear());
      const cell = within(within(canvasElement).getByRole('group', { name: VARIANTS[i].caption }));
      await userEvent.click(cell.getByRole('button', { name: VARIANTS[i].trigger }));
      return page.findByRole('dialog', { name: 'Search' });
    };
    const close = async () => {
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(page.queryByRole('dialog')).toBeNull());
    };

    await step('Everything on: the footer shows every key, and 1 chooses the first card', async () => {
      const dialog = await open(0);
      for (const hint of ['Back to Hub routes', 'Jump', 'Pin']) await expect(within(dialog).getByText(hint)).toBeInTheDocument();
      await expect(within(dialog).queryByText('New tab')).toBeNull();
      await userEvent.keyboard('1');
      await expect(args.onSelect).toHaveBeenCalledWith('board:hub-routes', { newTab: false });
      await waitFor(() => expect(page.queryByRole('dialog')).toBeNull());
    });

    await step('Everything on: ⌘D pins the highlighted card, ⌘↵ opens it in a new tab', async () => {
      await open(0);
      await userEvent.keyboard('{Meta>}d{/Meta}');
      await expect(args.onPin).toHaveBeenCalledWith('board:hub-routes');
      await userEvent.keyboard('{Meta>}{Enter}{/Meta}');
      await expect(args.onSelect).toHaveBeenLastCalledWith('board:hub-routes', { newTab: true });
      await waitFor(() => expect(page.queryByRole('dialog')).toBeNull());
    });

    await step('Everything on: → and ← move between the cards', async () => {
      const dialog = await open(0);
      const cards = within(dialog).getAllByRole('option').slice(0, 4);
      await expect(cards[0]).toHaveAttribute('data-selected', 'true');
      await userEvent.keyboard('{ArrowRight}');
      await expect(cards[1]).toHaveAttribute('data-selected', 'true');
      await userEvent.keyboard('{ArrowLeft}');
      await expect(cards[0]).toHaveAttribute('data-selected', 'true');
      await close();
    });

    await step('Everything on: Tab and Shift+Tab pick the next and previous filter, and b: picks Boards', async () => {
      const dialog = await open(0);
      const tabs = within(dialog).getAllByRole('tab');
      await userEvent.keyboard('{Tab}');
      await expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
      await expect(within(dialog).getByRole('combobox')).toHaveFocus();
      await userEvent.keyboard('{Shift>}{Tab}{/Shift}');
      await expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
      await userEvent.type(within(dialog).getByRole('combobox'), 'b:hub');
      await expect(args.onFilter).toHaveBeenLastCalledWith('board');
      await expect(within(dialog).getByRole('combobox')).toHaveValue('hub');
      await close();
    });

    await step('Closing resets the highlight: it reopens on the first card, not the last one moved to', async () => {
      await open(0);
      await userEvent.keyboard('{ArrowRight}{ArrowRight}');
      await close();
      const again = within(await open(0)).getAllByRole('option');
      await expect(again[0]).toHaveAttribute('data-selected', 'true');
      await close();
    });

    await step('No onPin: ⌘D does nothing and no Pin hint shows', async () => {
      const dialog = await open(1);
      await userEvent.keyboard('{Meta>}d{/Meta}');
      await expect(args.onPin).not.toHaveBeenCalled();
      await expect(within(dialog).queryByText('Pin')).toBeNull();
      await close();
    });

    await step('No cards: 1 types into the input and no Jump hint shows', async () => {
      const dialog = await open(2);
      await userEvent.keyboard('1');
      await expect(args.onSelect).not.toHaveBeenCalled();
      await expect(within(dialog).queryByText('Jump')).toBeNull();
      await expect(within(dialog).getByText('Nothing archived yet.')).toBeInTheDocument();
      await close();
    });

    await step('No filters: Tab and b: do nothing and no filter row shows', async () => {
      const dialog = await open(3);
      await expect(within(dialog).queryByRole('tablist')).toBeNull();
      await userEvent.keyboard('{Tab}');
      await userEvent.type(within(dialog).getByRole('combobox'), 'b:');
      await expect(args.onFilter).not.toHaveBeenCalled();
      await expect(within(dialog).queryByText('Next filter')).toBeNull();
      await close();
    });
  },
};
