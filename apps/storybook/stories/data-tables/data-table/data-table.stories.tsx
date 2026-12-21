import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import {
  applyCellEdit,
  DataTable,
  type CellEdit,
  type CellEditHandler,
  type ColumnDef,
  type ExpandedState,
  type SortingState,
  type StreamMode,
  type TableStream,
} from '@invana/tables';
import { Checkbox } from '@invana/forms';
import { Button, Card, CardContent, PropertyList, PropertyRow, SegmentedControl, type TableDensity } from '@invana/ui';

import variants from '../../../fixtures/data-tables/data-table.json';
import stores from '../../../fixtures/data-tables/stores.json';
import people from '../../../fixtures/data-tables/people.json';
import evaluationFeed from '../../../fixtures/data-tables/evaluation-feed.json';
import sessionFeed from '../../../fixtures/data-tables/session-feed.json';
import { ReplayFrame, useReplay } from '../../_story/replay';
import { ALL, jsx, snippets, sourceFor, variantArg } from '../../_story/source';
import { VariantGrid, type Log, type Variant } from '../../_story/variant-grid';
import { COLUMN_SETS, columnsSource, fieldColumns, type ColumnSetName, type Columns, type Field } from '../columns';
import { PickedCell } from '../picked-cell';
import { EVALUATIONS, SESSIONS } from '../usecases/fixtures';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- each variant's rows have their own shape
type Row = Record<string, any>;

/** One cell of the grid, as `fixtures/data-tables/data-table.json` writes it. */
interface TableVariant extends Variant {
  /** The column set, from `../columns.tsx` — cells draw React, so columns are code. */
  columns: ColumnSetName;
  /** The rows, or the name of a shared rows file. */
  data: Row[] | keyof typeof SHARED;
  /** Only the first rows of a shared file — a screenful. */
  limit?: number;
  /** Props passed as they are. */
  props?: {
    density?: TableDensity;
    seamless?: boolean;
    bordered?: boolean;
    enableSorting?: boolean;
    defaultSorting?: SortingState;
    enableColumnPinning?: boolean;
    enableColumnVisibility?: boolean;
    defaultColumnVisibility?: Record<string, boolean>;
    enableColumnResizing?: boolean;
    enableColumnReordering?: boolean;
    minWidth?: number;
    defaultExpanded?: ExpandedState;
    expandOnRowClick?: boolean;
    streamMode?: StreamMode;
    maxRows?: number;
    preview?: { total?: number; noun?: string };
    editTrigger?: 'click' | 'dblclick';
  };
  /** `getRowId` reads this field. */
  rowId?: string;
  /** `getSubRows` reads this field. */
  subRows?: string;
  /** `rowIndent` reads this field. */
  indent?: string;
  /** The row open elsewhere, by id; a row click moves it. */
  selected?: string;
  highlight?: {
    cells?: { column: string; below: number }[];
    row?: { column: string; equals: unknown };
  };
  /** `renderExpanded` lists these fields; a row whose `unless` matches has nothing to open. */
  detail?: { fields: string[]; unless?: { column: string; equals: unknown } };
  /** `preview.onOpen` — the `Open all` link. */
  open?: boolean;
  /** `onCellClick` picks a cell — this one to start — and `isCellHighlighted` draws it. */
  cellClick?: { row: string; column: string };
  toolbar?: 'density';
  footer?: 'edit' | 'fields' | 'cell';
  /** The stand-in server `onCellEdit` saves to: how long it takes, and the smallest number it takes. */
  save?: { delayMs: number; min: number; message: string };
  /** Drawn inside a card. */
  frame?: 'card';
  /** Rows a source sends, replayed one batch every `every` ms. */
  feed?: { name: keyof typeof FEEDS; every: number };
}

const VARIANTS = variants as unknown as TableVariant[];
/** The variant the play clicks and double-clicks. */
const CELL_CLICK = 'Cell Click and Double-Click Edit';

const SHARED = { stores, people, evaluations: EVALUATIONS, sessions: SESSIONS } as Record<string, Row[]>;

/** Each feed's batches. Sessions arrive as the fields that moved; the row is merged in the story. */
const FEEDS = {
  evaluations: evaluationFeed as Row[][],
  sessions: (sessionFeed as Row[]).map((r) => [r]),
};

const rowsOf = (v: TableVariant): Row[] => {
  const rows = typeof v.data === 'string' ? SHARED[v.data]! : v.data;
  return v.limit ? rows.slice(0, v.limit) : rows;
};

const DENSITIES = [
  { value: 'compact', label: 'Compact' },
  { value: 'default', label: 'Default' },
  { value: 'comfortable', label: 'Comfortable' },
];

/** TanStack hands `onSortingChange` / `onExpandedChange` the new state or an updater of the last one. */
const resolve = <T,>(next: T | ((old: T) => T), old: T) =>
  typeof next === 'function' ? (next as (old: T) => T)(old) : next;

/** What a cell edit carries that a server needs — the rest is the row itself. */
const editPayload = (e: CellEdit<Row>) => ({
  rowId: e.rowId,
  field: e.field,
  previousValue: e.previousValue,
  value: e.value,
});

interface Args {
  variant: string;
  onSortingChange: (sorting: SortingState) => void;
  onCellEdit: (edit: ReturnType<typeof editPayload>) => void;
  onRowClick: (rowId: string) => void;
  onCellClick: (cell: { rowId: string; columnId: string }) => void;
  onExpandedChange: (expanded: ExpandedState) => void;
  onOpen: () => void;
  onFieldChange: (id: string, changes: Partial<Field>) => void;
}

type Callbacks = Omit<Args, 'variant'>;

/** One variant, held the way a consumer holds it: rows in state, every callback answered. */
function LiveTable({ v, log, on }: { v: TableVariant; log: Log; on: Callbacks }) {
  const [rows, setRows] = React.useState(() => rowsOf(v));
  const [density, setDensity] = React.useState<TableDensity>(v.props?.density ?? 'default');
  const [selected, setSelected] = React.useState(v.selected);
  const [picked, setPicked] = React.useState(v.cellClick);
  const [last, setLast] = React.useState<{ edit: CellEdit<Row>; outcome: string } | null>(null);

  // The table owns sorting and expansion; the story keeps the last state it reported, to log
  // what an updater resolves to.
  const sorting = React.useRef<SortingState>(v.props?.defaultSorting ?? []);
  const expanded = React.useRef<ExpandedState>(v.props?.defaultExpanded ?? {});

  const onSortingChange = (next: SortingState | ((old: SortingState) => SortingState)) => {
    sorting.current = resolve(next, sorting.current);
    on.onSortingChange(sorting.current);
    log('onSortingChange', sorting.current);
  };

  const onExpandedChange = (next: ExpandedState | ((old: ExpandedState) => ExpandedState)) => {
    expanded.current = resolve(next, expanded.current);
    on.onExpandedChange(expanded.current);
    log('onExpandedChange', expanded.current);
  };

  const onCellEdit: CellEditHandler<Row> = async (edit) => {
    on.onCellEdit(editPayload(edit));
    log('onCellEdit', editPayload(edit));
    if (v.save) {
      const { delayMs, min, message } = v.save;
      setLast({ edit, outcome: 'saving…' });
      await new Promise((r) => setTimeout(r, delayMs));
      if (typeof edit.value === 'number' && edit.value < min) {
        setLast({ edit, outcome: `refused — ${message}` });
        log('refused', message);
        throw new Error(message);
      }
      setLast({ edit, outcome: 'saved' });
    }
    setRows((all) => applyCellEdit(all, edit));
  };

  const patch = (id: string, changes: Partial<Field>) => {
    on.onFieldChange(id, changes);
    log('onChange', { id, ...changes });
    setRows((all) => all.map((r) => (r.id === id ? { ...r, ...changes } : r)));
  };

  const columns = (v.columns === 'fields' ? fieldColumns(patch) : COLUMN_SETS[v.columns]) as Columns<Row>;
  const editable = columns.some((c) => (c.meta as { editable?: boolean } | undefined)?.editable);
  const sortable = v.props?.enableSorting !== false;
  const id = v.rowId;

  const stream = useFeed(v, log);

  const table = (
    <DataTable<Row>
      key={stream.epoch}
      {...v.props}
      columns={columns}
      data={rows}
      density={density}
      getRowId={id ? (r) => String(r[id]) : undefined}
      getSubRows={v.subRows ? (r) => r[v.subRows!] : undefined}
      rowIndent={v.indent ? (r) => r[v.indent!] : undefined}
      onSortingChange={sortable ? onSortingChange : undefined}
      onCellEdit={editable ? onCellEdit : undefined}
      onExpandedChange={v.subRows || v.detail ? onExpandedChange : undefined}
      isRowSelected={v.selected ? (r) => r[id!] === selected : undefined}
      onRowClick={
        v.selected
          ? (r) => {
              on.onRowClick(r[id!]);
              log('onRowClick', r[id!]);
              setSelected(r[id!]);
            }
          : undefined
      }
      onCellClick={
        v.cellClick
          ? (r, column) => {
              const cell = { rowId: r[id!], columnId: column };
              on.onCellClick(cell);
              log('onCellClick', cell);
              setPicked({ row: r[id!], column });
            }
          : undefined
      }
      isCellHighlighted={
        v.cellClick
          ? (r, column) => r[id!] === picked?.row && column === picked?.column
          : v.highlight?.cells
          ? (r, column) => v.highlight!.cells!.some((c) => c.column === column && r[column] < c.below)
          : undefined
      }
      isRowHighlighted={v.highlight?.row ? (r) => r[v.highlight!.row!.column] === v.highlight!.row!.equals : undefined}
      canExpand={v.detail?.unless ? (r) => r[v.detail!.unless!.column] !== v.detail!.unless!.equals : undefined}
      renderExpanded={
        v.detail
          ? (r) => (
              <PropertyList labelWidth={72}>
                {v.detail!.fields
                  .filter((f) => f !== 'error' || r[f])
                  .map((f) => (
                    <PropertyRow key={f} label={f} mono={f !== 'trigger'}>
                      {r[f] ?? '—'}
                    </PropertyRow>
                  ))}
              </PropertyList>
            )
          : undefined
      }
      preview={
        v.props?.preview
          ? {
              ...v.props.preview,
              onOpen: v.open
                ? () => {
                    on.onOpen();
                    log('preview.onOpen', null);
                  }
                : undefined,
            }
          : undefined
      }
      streaming={!!v.feed}
      stream={v.feed ? stream.source : undefined}
      toolbar={
        v.toolbar === 'density' ? (
          <SegmentedControl
            size="sm"
            options={DENSITIES}
            value={density}
            onValueChange={(d) => {
              log('density', d);
              setDensity(d as TableDensity);
            }}
          />
        ) : undefined
      }
      footer={
        v.footer === 'edit' ? (
          last ? (
            <PropertyList labelWidth={96}>
              <PropertyRow label="rowId" mono>
                {last.edit.rowId}
              </PropertyRow>
              <PropertyRow label="field" mono>
                {last.edit.field}
              </PropertyRow>
              <PropertyRow label="previousValue" mono>
                {JSON.stringify(last.edit.previousValue)}
              </PropertyRow>
              <PropertyRow label="value" mono>
                {JSON.stringify(last.edit.value)}
              </PropertyRow>
              <PropertyRow label="outcome">{last.outcome}</PropertyRow>
            </PropertyList>
          ) : (
            'Edit a cell — what onCellEdit receives shows here.'
          )
        ) : v.footer === 'cell' ? (
          <PickedCell rowId={picked?.row} row={rows.find((r) => r[id!] === picked?.row)} column={picked?.column} />
        ) : v.footer === 'fields' ? (
          `${rows.length} fields · ${rows.filter((r) => r.semanticType === 'metric').length} metric · 1 filter`
        ) : undefined
      }
    />
  );

  if (v.feed)
    return (
      <ReplayFrame replay={stream.replay} noun="batch" width={1200}>
        {table}
      </ReplayFrame>
    );
  if (v.frame === 'card')
    return (
      <Card>
        <CardContent>{table}</CardContent>
      </Card>
    );
  return table;
}

/**
 * A source of rows replayed from JSON: the table subscribes through `stream`, and each batch the
 * replay reaches is emitted into it — the way a socket would. Restarting the replay remounts
 * the table (a new `epoch`), which starts its rows over from `data`.
 */
function useFeed(v: TableVariant, log: Log) {
  const batches = v.feed ? FEEDS[v.feed.name] : [];
  const replay = useReplay(batches.length, { every: v.feed?.every, autoplay: !!v.feed });
  const [epoch, setEpoch] = React.useState(0);
  const emit = React.useRef<((rows: Row[]) => void) | null>(null);
  const sent = React.useRef(0);
  // An upsert sends the whole row; the feed holds only what moved, so merge it into the last.
  const current = React.useRef(new Map<string, Row>());

  const source = React.useCallback<TableStream<Row>>((push) => {
    emit.current = push;
    return () => {
      emit.current = null;
    };
  }, []);

  React.useEffect(() => {
    if (!v.feed) return;
    if (replay.at < sent.current) {
      sent.current = 0;
      current.current = new Map();
      setEpoch((e) => e + 1);
      return;
    }
    const arrived = batches.slice(sent.current, replay.at).flat();
    sent.current = replay.at;
    if (!arrived.length) return;
    const rows = arrived.map((r): Row => {
      if (v.feed!.name !== 'sessions') return r;
      const whole = { ...(current.current.get(r.id) ?? SESSIONS.find((s) => s.id === r.id)), ...r };
      current.current.set(r.id, whole);
      return whole;
    });
    emit.current?.(rows);
    log('emit', rows.map((r) => (v.feed!.name === 'sessions' ? r.id : r.at)));
  }, [replay.at]); // eslint-disable-line react-hooks/exhaustive-deps -- a new frame is the only trigger

  return { replay, source, epoch };
}

/** The Code tab for one variant: its rows, its columns, and the call with every callback named. */
function source(v: TableVariant) {
  const rows = rowsOf(v);
  const columns = v.columns === 'fields' ? fieldColumns(() => {}) : COLUMN_SETS[v.columns];
  const props = { ...v.props };
  const setup: string[] = [];
  const call: Record<string, string | { literal: string } | undefined> = { columns: 'columns', data: 'rows' };

  if (props.density && v.toolbar !== 'density') call.density = { literal: props.density };
  if (props.seamless) call.seamless = 'true';
  if (props.bordered === false) call.bordered = 'false';
  if (props.enableSorting === false) call.enableSorting = 'false';
  if (props.defaultSorting) call.defaultSorting = JSON.stringify(props.defaultSorting);
  if (props.enableColumnPinning) call.enableColumnPinning = 'true';
  if (props.enableColumnResizing) call.enableColumnResizing = 'true';
  if (props.enableColumnReordering) call.enableColumnReordering = 'true';
  if (props.minWidth) call.minWidth = String(props.minWidth);
  if (v.rowId) call.getRowId = `(r) => r.${v.rowId}`;
  if (v.subRows) call.getSubRows = `(r) => r.${v.subRows}`;
  if (v.indent) call.rowIndent = `(r) => r.${v.indent}`;
  if (props.defaultExpanded) call.defaultExpanded = JSON.stringify(props.defaultExpanded);
  if (props.expandOnRowClick) call.expandOnRowClick = 'true';
  if (props.editTrigger) call.editTrigger = { literal: props.editTrigger };

  if (props.enableSorting !== false) {
    setup.push('// The new sort, or an updater of the last one: [{ id: "margin", desc: false }]', 'const onSortingChange = (sorting) => {};');
    call.onSortingChange = 'onSortingChange';
  }
  if (columns.some((c) => (c.meta as { editable?: boolean } | undefined)?.editable)) {
    setup.push(
      '// { rowId, field, previousValue, value, updatedRow, … } — return a promise to save on a server;',
      '// a rejection puts the old value back and says why on the cell.',
      'const [rows, setRows] = React.useState(initial);',
      'const onCellEdit = async (edit) => {',
      v.save ? `  await api.patch(\`/schedules/\${edit.rowId}\`, { [edit.field]: edit.value });` : '',
      '  setRows((all) => applyCellEdit(all, edit));',
      '};',
    );
    call.onCellEdit = 'onCellEdit';
  }
  if (v.subRows || v.detail) {
    setup.push('// Which rows are open, by row id: { "finance": true }', 'const onExpandedChange = (expanded) => {};');
    call.onExpandedChange = 'onExpandedChange';
  }
  if (v.cellClick) {
    setup.push(
      '// A single click picks a cell (the row, and the column id); a double-click edits it.',
      `const [picked, setPicked] = React.useState(${JSON.stringify(v.cellClick)});`,
    );
    call.onCellClick = `(row, columnId) => setPicked({ row: row.${v.rowId}, column: columnId })`;
    call.isCellHighlighted = `(row, columnId) => row.${v.rowId} === picked.row && columnId === picked.column`;
  }
  if (v.highlight?.cells) {
    const rules = v.highlight.cells.map((c) => `(columnId === "${c.column}" && row.${c.column} < ${c.below})`);
    call.isCellHighlighted = `(row, columnId) => ${rules.join(' || ')}`;
  }
  if (v.highlight?.row) call.isRowHighlighted = `(row) => row.${v.highlight.row.column} === ${JSON.stringify(v.highlight.row.equals)}`;
  if (v.selected) {
    setup.push(`const [selected, setSelected] = React.useState(${JSON.stringify(v.selected)});`);
    call.isRowSelected = `(row) => row.${v.rowId} === selected`;
    call.onRowClick = `(row) => setSelected(row.${v.rowId})`;
  }
  if (v.detail) {
    if (v.detail.unless) call.canExpand = `(r) => r.${v.detail.unless.column} !== ${JSON.stringify(v.detail.unless.equals)}`;
    call.renderExpanded = `(r) => (\n    <PropertyList labelWidth={72}>\n${v.detail.fields
      .map((f) => `      <PropertyRow label="${f}">{r.${f}}</PropertyRow>`)
      .join('\n')}\n    </PropertyList>\n  )`;
  }
  if (props.preview) {
    if (v.open) setup.push('// Called with nothing: open the rows in full.', 'const onOpen = () => {};');
    const p = { ...props.preview };
    call.preview = v.open ? `{ total: ${p.total}, noun: "${p.noun}", onOpen }` : JSON.stringify(p);
  }
  if (v.feed) {
    setup.push(
      '// The source: call emit with each batch as it arrives; return what closes it.',
      'const stream = (emit) => {',
      '  const socket = new WebSocket(url);',
      '  socket.onmessage = (m) => emit(JSON.parse(m.data));',
      '  return () => socket.close();',
      '};',
    );
    call.streaming = 'live';
    call.stream = 'stream';
    call.streamMode = { literal: props.streamMode ?? 'prepend' };
    if (props.maxRows) call.maxRows = String(props.maxRows);
  }
  if (v.toolbar === 'density') {
    setup.push('const [density, setDensity] = React.useState("default");');
    call.density = 'density';
    call.toolbar = '<SegmentedControl size="sm" options={DENSITIES} value={density} onValueChange={setDensity} />';
  }
  if (v.footer === 'fields') call.footer = '`${rows.length} fields`';

  const shown = rows.length > 8 ? rows.slice(0, 3) : rows;
  const comment = rows.length > 8 ? `${v.caption} — the first 3 of ${rows.length} rows` : v.caption;
  const tag = jsx('DataTable', call);
  return {
    comment,
    data: { [setup.some((s) => s.includes('useState(initial)')) ? 'initial' : 'rows']: shown, columns: columnsSource(columns) },
    setup: setup.filter(Boolean).join('\n'),
    call: v.frame === 'card' ? `<Card>\n  <CardContent>\n    ${tag.replace(/\n/g, '\n    ')}\n  </CardContent>\n</Card>` : tag,
  };
}

const meta = {
  title: 'Data Tables/DataTable',
  parameters: {
    layout: 'padded',
    docs: {
      source: {
        language: 'tsx',
        transform: sourceFor(VARIANTS, (picked) =>
          snippets(
            [
              "import { DataTable, applyCellEdit } from '@invana/tables';",
              "import { Card, CardContent, PropertyList, PropertyRow, SegmentedControl } from '@invana/ui';",
              '// `cell: "…"` marks a column that draws its own cell — see stories/data-tables/columns.tsx.',
            ],
            picked.map(source),
          ),
        ),
      },
    },
  },
  args: {
    variant: VARIANTS[0]!.caption,
    onSortingChange: fn(),
    onCellEdit: fn(),
    onRowClick: fn(),
    onCellClick: fn(),
    onExpandedChange: fn(),
    onOpen: fn(),
    onFieldChange: fn(),
  },
  argTypes: { variant: variantArg(VARIANTS) },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

/**
 * Every row at once — the table a card, an answer or a record shows, with no search and no page
 * line (that is `PaginatedTable`, or `RemotePaginatedTable` when the server holds the rows).
 * One variant per feature, from `fixtures/data-tables/data-table.json`: sorting, highlighting,
 * pinned / resized / reordered columns, cells edited in place (a save that takes a moment and
 * refuses a schedule under five minutes), a click that picks a cell (`onCellClick`, drawn with
 * `isCellHighlighted`) while a double-click edits it (`editTrigger="dblclick"`), rows under rows, detail under a row, a preview with
 * `Open all`, a replayed stream (prepend, and upsert by id), the three densities, `seamless`, `bordered={false}`
 * inside a card, a grid of always-on controls, and the journal with its selection and indent.
 *
 * Heavy, so the `variant` select draws one at a time. Every callback is in the Actions panel and
 * under the table.
 */
export const DataTableStory: Story = {
  name: 'DataTable',
  render: ({ variant, ...on }) => (
    <VariantGrid variants={VARIANTS} variant={variant}>
      {(v, log) => <LiveTable v={v} log={log} on={on} />}
    </VariantGrid>
  ),
  play: async ({ mount, canvasElement, args, step }) => {
    // The select draws one variant, so the play also draws the one whose clicks it checks.
    const { variant, ...on } = args;
    await mount(
      <VariantGrid variants={VARIANTS.filter((v) => v.caption === variant || v.caption === CELL_CLICK)} variant={ALL}>
        {(v, log) => <LiveTable v={v} log={log} on={on} />}
      </VariantGrid>,
    );
    const picks = within(within(canvasElement).getByRole('group', { name: CELL_CLICK }));
    await step('A click picks the cell and does not edit it', async () => {
      await userEvent.click(picks.getByRole('button', { name: 'Pull fx_rates' }));
      await expect(args.onCellClick).toHaveBeenLastCalledWith({ rowId: 's3', columnId: 'name' });
      await expect(picks.queryByRole('textbox')).toBeNull();
      await expect(picks.getByRole('button', { name: 'Pull fx_rates' }).closest('td')).toHaveAttribute('data-highlighted');
      await expect(picks.getByRole('list', { name: 'Events' })).toHaveTextContent('"rowId": "s3"');
    });
    await step('A double-click opens the editor; Escape puts it back', async () => {
      await userEvent.dblClick(picks.getByRole('button', { name: 'Pull fx_rates' }));
      const field = picks.getByRole('textbox');
      await expect(field).toHaveValue('Pull fx_rates');
      await userEvent.keyboard('{Escape}');
      await expect(picks.queryByRole('textbox')).toBeNull();
      await expect(args.onCellEdit).not.toHaveBeenCalled();
    });
    if (variant !== 'Default') return;
    const cell = within(within(canvasElement).getByRole('group', { name: 'Default' }));
    await step('Sort by store', async () => {
      await userEvent.click(cell.getByRole('button', { name: 'Store' }));
      await expect(args.onSortingChange).toHaveBeenCalledWith([{ id: 'store', desc: false }]);
    });
    await step('The rows are in name order, and the sort is logged', async () => {
      const rows = cell.getAllByRole('row');
      await expect(rows[1]).toHaveTextContent('Airport');
      await expect(cell.getByRole('list', { name: 'Events' })).toHaveTextContent('[{ "id": "store", "desc": false }]');
    });
  },
};

interface Store {
  store: string;
  region: string;
  revenue: number;
}

/** Stores to pick from: a checkbox per row, and the selection bar once any is picked. */
function SelectionDemo({ onRowClick }: { onRowClick: (rowId: string) => void }) {
  const rows = (stores as Store[]).slice(0, 6);
  const [picked, setPicked] = React.useState<Set<string>>(new Set());
  const toggle = (name: string) =>
    setPicked((now) => {
      const next = new Set(now);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  const columns: ColumnDef<Store>[] = [
    {
      id: 'pick',
      header: '',
      cell: ({ row }) => (
        <Checkbox
          aria-label={`Pick ${row.original.store}`}
          checked={picked.has(row.original.store)}
          onCheckedChange={() => toggle(row.original.store)}
        />
      ),
    },
    { accessorKey: 'store', header: 'Store' },
    { accessorKey: 'region', header: 'Region' },
    { accessorKey: 'revenue', header: 'Revenue' },
  ];
  return (
    <DataTable
      data={rows}
      columns={columns}
      getRowId={(row) => row.store}
      toolbar={<span className="text-muted-foreground">{rows.length} stores</span>}
      selection={{
        count: picked.size,
        actions: (
          <>
            <Button size="sm" variant="outline" onClick={() => onRowClick([...picked].join(', '))}>
              Fix
            </Button>
            <Button size="sm" variant="outline" disabled={picked.size < 2}>
              Merge
            </Button>
          </>
        ),
        onClear: () => setPicked(new Set()),
      }}
    />
  );
}

/**
 * The selection bar: the caller counts the picked rows and passes `selection` with `count`,
 * `actions` and `onClear`. With any picked, the toolbar reads *n picked*, then the actions, then
 * Clear, in place of its search and filters; Clear returns them.
 */
export const Selection: Story = {
  render: ({ onRowClick }) => <SelectionDemo onRowClick={onRowClick} />,
  play: async ({ canvasElement, args, step }) => {
    const canvas = within(canvasElement);
    await step('Picking rows shows the bar with their count', async () => {
      await userEvent.click(canvas.getByRole('checkbox', { name: 'Pick North Mall' }));
      await expect(canvas.getByRole('region', { name: 'Picked rows' })).toHaveTextContent('1 picked');
    });
    await step('An action gets the pick; Clear empties it', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Fix' }));
      await expect(args.onRowClick).toHaveBeenCalledWith('North Mall');
      await userEvent.click(canvas.getByRole('button', { name: 'Clear' }));
      await expect(canvas.queryByRole('region', { name: 'Picked rows' })).toBeNull();
    });
  },
};
