import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import {
  Button,
  PropertyList,
  PropertyRow,
  SearchCards,
  SearchDialog as Component,
  SearchDialogInput,
  SearchFilters,
  SearchFooter,
  SearchGroup,
  SearchItem,
  SearchList,
  SearchPreview,
  type SearchCard,
  type SearchFilterItem,
  type SearchHint,
} from '@invana/ui';
import { Circle, Database, Download, Flag, Layers, LayoutGrid, List, Lock, Send, Settings, SlidersHorizontal } from 'lucide-react';

import VARIANTS_JSON from '../../../../fixtures/ui-extended/search-dialog.json';
import { snippets, sourceFor, variantArg } from '../../../_story/source';
import { VariantGrid, type Log, type Variant } from '../../../_story/variant-grid';

/** Icons by the name the fixture gives them. */
const ICONS: Record<string, React.ElementType> = {
  Circle, Database, Download, Flag, Layers, LayoutGrid, List, Lock, Send, Settings, SlidersHorizontal,
};

interface Row {
  value: string;
  icon: string;
  color?: string;
  title: string;
  detail?: string;
  meta?: string;
  top?: boolean;
}

interface SearchVariant extends Variant {
  trigger: string;
  query: string;
  filter: string;
  chip?: { label: string; icon: string };
  filters: SearchFilterItem[];
  cards: (Omit<SearchCard, 'icon'> & { icon: string })[];
  groups: { heading: string; items: Row[] }[];
  preview: { icon: string; color?: string; title: string; detail: string; facts: [string, string][] };
  hints: SearchHint[];
  aside?: string;
}

const VARIANTS = VARIANTS_JSON as unknown as SearchVariant[];

interface Args {
  variant: string;
  onSelect: (value: string) => void;
  onFilter: (value: string) => void;
}

const meta = {
  title: 'UI/UI Extended/SearchDialog',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        language: 'tsx',
        transform: sourceFor(VARIANTS, (picked) =>
          snippets(
            ["import { SearchDialog, SearchDialogInput, SearchFilters, SearchList, SearchCards, SearchGroup, SearchItem, SearchPreview, SearchFooter } from '@invana/ui';"],
            picked.map((v) => ({
              comment: v.caption,
              setup: [
                '// The host fetches, ranks and counts; the list never filters on its own.',
                '// open(value) receives the card or row picked; setActive the highlighted one, for the preview.',
              ].join('\n'),
              call: [
                '<SearchDialog open={open} onOpenChange={setOpen} value={active} onValueChange={setActive}>',
                `  <SearchDialogInput value={q} onValueChange={setQ}${v.chip ? ` chip={{ label: ${JSON.stringify(v.chip.label)} }} onChipRemove={() => setKind("all")}` : ''} />`,
                '  <SearchFilters items={filters} value={kind} onValueChange={setKind} />',
                `  <SearchList${v.cards.length ? ' header={<SearchCards items={cards} onSelect={open} />}' : ''} preview={<SearchPreview title="…" />}>`,
                ...v.groups.map((g) => `    <SearchGroup heading=${JSON.stringify(g.heading)}>{/* <SearchItem … /> × ${g.items.length} */}</SearchGroup>`),
                '  </SearchList>',
                '  <SearchFooter hints={hints} />',
                '</SearchDialog>',
              ].join('\n'),
            })),
          ),
        ),
      },
    },
  },
  args: { variant: 'All', onSelect: fn(), onFilter: fn() },
  argTypes: { variant: variantArg(VARIANTS) },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

/** Holds what a host holds: open, the typed text, the filter, the highlighted item. */
function Live({ v, args, log }: { v: SearchVariant; args: Args; log: Log }) {
  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState(v.query);
  const [kind, setKind] = React.useState(v.filter);
  const [active, setActive] = React.useState('');
  const select = (value: string) => {
    args.onSelect(value);
    log('onSelect', value);
    setOpen(false);
  };
  const filter = (value: string) => {
    args.onFilter(value);
    log('onFilter', value);
    setKind(value);
  };
  const chip = kind === v.filter && v.chip ? { label: v.chip.label, icon: ICONS[v.chip.icon] } : null;
  const PreviewIcon = ICONS[v.preview.icon];
  return (
    <>
      <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
        {v.trigger}
      </Button>
      <Component open={open} onOpenChange={setOpen} value={active} onValueChange={setActive}>
        <SearchDialogInput
          value={q}
          onValueChange={setQ}
          placeholder="Search Invana or jump to…"
          chip={chip}
          onChipRemove={() => filter('all')}
        />
        <SearchFilters items={v.filters} value={kind} onValueChange={filter} />
        <SearchList
          header={
            <SearchCards
              aside="1–4"
              items={v.cards.map((c) => ({ ...c, icon: ICONS[c.icon] }))}
              onSelect={select}
            />
          }
          preview={
            <SearchPreview
              icon={PreviewIcon}
              color={v.preview.color}
              title={v.preview.title}
              detail={v.preview.detail}
              actions={
                <>
                  <Button size="sm">Open</Button>
                  <Button size="sm" variant="outline">
                    New tab
                  </Button>
                </>
              }
            >
              <PropertyList labelWidth="auto">
                {v.preview.facts.map(([label, value]) => (
                  <PropertyRow key={label} label={label}>
                    {value}
                  </PropertyRow>
                ))}
              </PropertyList>
            </SearchPreview>
          }
        >
          {v.groups.map((g) => (
            <SearchGroup key={g.heading} heading={g.heading}>
              {g.items.map((r) => (
                <SearchItem
                  key={r.value}
                  value={r.value}
                  icon={ICONS[r.icon]}
                  color={r.color}
                  title={r.title}
                  match={q || undefined}
                  detail={r.detail}
                  meta={r.meta}
                  top={r.top}
                  onSelect={select}
                />
              ))}
            </SearchGroup>
          ))}
        </SearchList>
        <SearchFooter hints={v.hints} aside={v.aside} />
      </Component>
    </>
  );
}

/**
 * Search that opens on the reader's recent work, from `fixtures/ui-extended/search-dialog.json`:
 * **Jump back in** cards, then the groups with a preview beside them; typed text bolds where it
 * matches; a filter narrows to one kind and shows as a chip in the input.
 *
 * The host fetches, ranks and counts (in Studio, the engine does); the list never filters on its
 * own, so the order it is given is the order it draws.
 */
export const SearchDialog: Story = {
  render: (args) => (
    <VariantGrid variants={VARIANTS} variant={args.variant}>
      {(v, log) => <Live v={v} args={args} log={log} />}
    </VariantGrid>
  ),
  play: async ({ canvasElement, args, step }) => {
    const page = within(canvasElement.ownerDocument.body);
    const cell = (i: number) => within(within(canvasElement).getByRole('group', { name: VARIANTS[i].caption }));

    await step('Opened: a Jump back in card opens its place', async () => {
      await userEvent.click(cell(0).getByRole('button', { name: VARIANTS[0].trigger }));
      const dialog = await page.findByRole('dialog', { name: 'Search' });
      await expect(within(dialog).getByText('Jump back in')).toBeInTheDocument();
      await userEvent.click(within(dialog).getByRole('option', { name: /Hub routes/ }));
      await expect(args.onSelect).toHaveBeenCalledWith('board:hub-routes');
      await waitFor(() => expect(page.queryByRole('dialog')).toBeNull());
    });

    await step('One kind: ⌫ in the empty input removes the Boards chip', async () => {
      await userEvent.click(cell(2).getByRole('button', { name: VARIANTS[2].trigger }));
      const dialog = await page.findByRole('dialog', { name: 'Search' });
      await expect(within(dialog).getByRole('tab', { name: /Boards/ })).toHaveAttribute('aria-selected', 'true');
      await userEvent.keyboard('{Backspace}');
      await expect(args.onFilter).toHaveBeenCalledWith('all');
      await expect(within(dialog).queryByRole('button', { name: 'Remove the Boards filter' })).toBeNull();
      await userEvent.keyboard('{Escape}');
    });

    await step('Tab and Shift+Tab in the input pick the next and previous filter', async () => {
      await userEvent.click(cell(2).getByRole('button', { name: VARIANTS[2].trigger }));
      const dialog = await page.findByRole('dialog', { name: 'Search' });
      const input = within(dialog).getByRole('combobox');
      const tabs = within(dialog).getAllByRole('tab');
      const at = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
      await userEvent.keyboard('{Tab}');
      await expect(tabs[(at + 1) % tabs.length]).toHaveAttribute('aria-selected', 'true');
      await expect(input).toHaveFocus();
      await userEvent.keyboard('{Shift>}{Tab}{/Shift}');
      await expect(tabs[at]).toHaveAttribute('aria-selected', 'true');
      await userEvent.keyboard('{Escape}');
    });
  },
};
