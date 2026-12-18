import type * as React from "react";
import type {
  ColumnDef,
  ExpandedState,
  OnChangeFn,
  RowData,
  SortingState,
  VisibilityState,
} from "@tanstack/react-table";
import type { TableDensity } from "@invana/ui";
import type { CellEditHandler, FilterValues, TableFilter } from "../types";

/**
 * Picked rows, as the caller counts them. With `count` above 0 the toolbar
 * shows *n picked*, the `actions` (Fix, Merge), and Clear, in place of its
 * search and filters, so what can be done to the pick is where the eye is.
 */
export interface TableSelection {
  count: number;
  actions?: React.ReactNode;
  onClear: () => void;
}

/**
 * Everything a table reads the same way whether it shows every row, pages
 * them itself or asks a server for each page. `DataTable`, `PaginatedTable`
 * and `RemotePaginatedTable` each take all of this, and add only their own
 * chrome on top.
 */
export interface TableBaseProps<TData extends RowData> {
  // TanStack's own idiom: a column's value type varies by column, and a
  // `ColumnDef<T, string>` is not assignable to `ColumnDef<T, unknown>`.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  columns: ColumnDef<TData, any>[];
  /** Sort by a header click. On by default; a column opts out with `enableSorting: false`. */
  enableSorting?: boolean;
  /** Controlled sorting state. */
  sorting?: SortingState;
  onSortingChange?: OnChangeFn<SortingState>;
  /** The sort to start from, when `sorting` is not controlled. */
  defaultSorting?: SortingState;
  /**
   * Offer the column picker at the end of the toolbar: an icon while every
   * column shows, *Columns · n hidden* once any is hidden.
   */
  enableColumnVisibility?: boolean;
  /** Controlled column visibility, by column id: `false` hides one. */
  columnVisibility?: VisibilityState;
  /** Called with each change in the picker, so a caller can keep the choice (per person, per table). */
  onColumnVisibilityChange?: OnChangeFn<VisibilityState>;
  /** The columns to start from, when `columnVisibility` is not controlled: a wide table hides all but its first few. */
  defaultColumnVisibility?: VisibilityState;
  /** Drag a header by its grip to move the column. */
  enableColumnReordering?: boolean;
  /** Drag a header's right edge to resize the column. */
  enableColumnResizing?: boolean;
  /** Pin columns to either edge, from the column picker. */
  enableColumnPinning?: boolean;
  /**
   * Saves a cell edited in place. A column opts in with `meta.editable` (and
   * `meta.editType` / `meta.options`); return a promise to save asynchronously.
   */
  onCellEdit?: CellEditHandler<TData>;
  /**
   * What opens an editable cell's editor. `click` (the default) opens it on a
   * click or `Enter`. `dblclick` leaves a single click to `onCellClick` — the
   * cell is picked, its details shown — and opens the editor on a double-click,
   * or `F2` on the focused cell (`Enter` on it is a click). Either way `Enter`
   * saves and `Escape` puts the value back.
   */
  editTrigger?: "click" | "dblclick";
  /** Anything beside the table's own controls, at the start of the toolbar. */
  toolbar?: React.ReactNode;
  /** Rows the caller has picked; with any, the toolbar becomes the selection bar. */
  selection?: TableSelection;
  /** Content rendered as a sticky summary bar inside the table's bordered container, below the rows. */
  footer?: React.ReactNode;
  className?: string;
  /** What an empty table says. Defaults to `No results.` */
  emptyState?: React.ReactNode;
  /**
   * Presentational row grouping — returns the group a row belongs to, or
   * `null` for none. A full-width header row is emitted whenever the key
   * changes from the previous row.
   *
   * Deliberately *not* TanStack's aggregating grouping model. This is for a
   * list that already arrives in the right order and wants section headings in
   * it — a story index, a queue split into questions/proposals/results. It
   * sorts nothing and aggregates nothing, so it cannot disagree with the order
   * the caller chose.
   */
  groupBy?: (row: TData) => string | null | undefined;
  /** What a group header row contains. Defaults to the key. */
  renderGroupHeader?: (key: string, rows: TData[]) => React.ReactNode;
  /**
   * `compact` is the dense reading — 26px rows at `text-sm`, which is what a
   * journal, a trace or a step's output table is drawn at.
   */
  density?: TableDensity;
  /**
   * No box, and nothing wasted on its outside: only the rules between rows are
   * drawn, and the first and last columns sit flush with the text around the
   * table. For a table set into running text — an assistant's answer — whose
   * columns should start where the sentence above it does.
   */
  seamless?: boolean;
  /**
   * Draw the box. Off for a table inside a card or a panel, whose edge already
   * frames it — a second border a few pixels in reads as a box inside a box —
   * while its cells keep their padding. `seamless` draws no box either way.
   */
  bordered?: boolean;
  /**
   * How deep this row sits under another — a child run under the run that
   * spawned it. Indents the **first** cell only, so the shape of the list is
   * carried by the column a reader is scanning and not by the whole row.
   *
   * Presentational, like `groupBy`: it nests nothing and sorts nothing, because
   * the caller already has the rows in the order it wants them.
   */
  rowIndent?: (row: TData) => number | undefined;
  /**
   * Which row is the one being read elsewhere — the run open in the panel, the
   * step open on its page. Drawn as an accent ground with a rule down its
   * leading edge, so it is still findable after a scroll.
   */
  isRowSelected?: (row: TData) => boolean;
  /**
   * Rows called out for what they say — the worst store, the outlier — on a
   * tinted ground. Unlike `isRowSelected` nothing is open elsewhere, so there
   * is no leading rule.
   */
  isRowHighlighted?: (row: TData) => boolean;
  /**
   * Single cells called out — the figure that breaches a limit, the value
   * that changed. The same tint as `isRowHighlighted`, on that cell only.
   */
  isCellHighlighted?: (row: TData, columnId: string) => boolean;
  /**
   * The total row: set bold under a rule, and not counted among the rows a
   * preview says it shows. Pass it last in the rows.
   */
  isTotalRow?: (row: TData) => boolean;
  /**
   * Extra class(es) for a body row, asked per row and applied after the
   * table's own, so they win — a stream tinted by each event's verdict.
   */
  rowClassName?: (row: TData) => string | undefined;
  /** Extra class(es) for the header row. */
  headerRowClassName?: string;
  /**
   * The narrowest the table may draw, in px. A wide table keeps its columns
   * legible and scrolls sideways instead of squeezing them.
   */
  minWidth?: number;
  /** Makes rows activate — click, `Enter` or `Space`. */
  onRowClick?: (row: TData) => void;
  /**
   * A body cell was clicked — the header never, nor a cell whose editor is
   * open (a click inside the field is typing, not picking). Fires before
   * `onRowClick` when both are set, since the cell is inside the row; a
   * double-click is two clicks, so it fires twice. Cells take no focus of
   * their own: `Enter` on an editable cell's value is a click, so it fires
   * there, and a keyboard reader picks a whole row with `onRowClick`. Pair
   * with `isCellHighlighted` to draw the picked cell.
   */
  onCellClick?: (row: TData, columnId: string) => void;
  /**
   * Rows under a row, with the same columns — a plan's subtasks, a folder's
   * files, a dataset's tables. A row with children gets a chevron in its first
   * cell; each level indents that cell, as `rowIndent` does for a flat list
   * (and wins over it). Sorting orders siblings, so children stay under their
   * parent; pagination counts top-level rows, so opening one never pushes
   * another onto the next page.
   */
  getSubRows?: (row: TData) => TData[] | undefined;
  /**
   * Anything under a row, the full width of the table — a payload, a small
   * table, a trace. Drawn with no box of its own, aligned with the row's
   * content. Every row can open one unless `canExpand` says otherwise.
   */
  renderExpanded?: (row: TData) => React.ReactNode;
  /** Which rows `renderExpanded` has something for. Defaults to all of them. */
  canExpand?: (row: TData) => boolean;
  /**
   * Which rows start open: `true` for all, or `{ [rowId]: true }` for some.
   * Ignored when `expanded` is controlled.
   */
  defaultExpanded?: ExpandedState;
  /** Which rows are open, by row id — `true` for all. Controlled. */
  expanded?: ExpandedState;
  onExpandedChange?: OnChangeFn<ExpandedState>;
  /** Also open and close a row by clicking it, not only its chevron. */
  expandOnRowClick?: boolean;
  /**
   * A row's id — what `expanded` is keyed by. Defaults to its position
   * (`0`, `0.1`, …), which moves when the data does; pass one to keep a row
   * open across a refetch or a sort.
   */
  getRowId?: (row: TData, index: number, parent?: { id: string }) => string;
}

/** The props the grid itself draws from; the rest shape the model. */
export type TableViewProps<TData extends RowData> = Pick<
  TableBaseProps<TData>,
  | "footer"
  | "emptyState"
  | "groupBy"
  | "renderGroupHeader"
  | "density"
  | "seamless"
  | "bordered"
  | "rowIndent"
  | "isRowSelected"
  | "isRowHighlighted"
  | "isCellHighlighted"
  | "isTotalRow"
  | "rowClassName"
  | "headerRowClassName"
  | "minWidth"
  | "onRowClick"
  | "onCellClick"
  | "getSubRows"
  | "renderExpanded"
  | "expandOnRowClick"
  | "enableColumnReordering"
  | "enableColumnResizing"
  | "enableSorting"
>;

/** Picks the view props out of a component's props, so each passes them on whole. */
export function pickViewProps<TData extends RowData>(
  props: TableBaseProps<TData>,
): TableViewProps<TData> {
  return {
    footer: props.footer,
    emptyState: props.emptyState,
    groupBy: props.groupBy,
    renderGroupHeader: props.renderGroupHeader,
    density: props.density,
    seamless: props.seamless,
    bordered: props.bordered,
    rowIndent: props.rowIndent,
    isRowSelected: props.isRowSelected,
    isRowHighlighted: props.isRowHighlighted,
    isCellHighlighted: props.isCellHighlighted,
    isTotalRow: props.isTotalRow,
    rowClassName: props.rowClassName,
    headerRowClassName: props.headerRowClassName,
    minWidth: props.minWidth,
    onRowClick: props.onRowClick,
    onCellClick: props.onCellClick,
    getSubRows: props.getSubRows,
    renderExpanded: props.renderExpanded,
    expandOnRowClick: props.expandOnRowClick,
    enableColumnReordering: props.enableColumnReordering,
    enableColumnResizing: props.enableColumnResizing,
    enableSorting: props.enableSorting,
  };
}

/**
 * Search and filter chips — the same props on both paged tables. Where the
 * work happens is the table's: `PaginatedTable` narrows its rows in memory,
 * `RemotePaginatedTable` sends the picks to `fetchPage`. Either way the
 * callbacks hear every change and the table goes back to its first page.
 */
export interface TableFilterProps<TData> {
  /** Draw the search box. On by default. */
  searchable?: boolean;
  searchPlaceholder?: string;
  /** Controlled search text. */
  search?: string;
  onSearchChange?: (value: string) => void;
  /** The filter chips, in order, after the search box. */
  filters?: TableFilter<TData>[];
  /** Controlled filter values, by filter id. */
  filterValues?: FilterValues;
  /** The values to start from, when `filterValues` is not controlled. */
  defaultFilterValues?: FilterValues;
  onFiltersChange?: (values: FilterValues) => void;
  /**
   * What the rows are, for the count at the end of the filter row —
   * `23 of 91 events`. Shown whenever there are filters.
   */
  noun?: string;
}
