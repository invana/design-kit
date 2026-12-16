import type * as React from "react"
import type { AskState, BlockKind, BlockOptionsByKind, SpecStream } from "@invana/blocks"

import type { BoardPatch } from "./stream"
import type { Bound, StatusDotProps, WorldDefinitionData } from "@invana/ui"

/**
 * A board is **data**. Everything in this file is JSON-serialisable, with
 * one deliberate exception noted on {@link PanelSpec.render}.
 *
 * That constraint is the whole design. A spec can come from an API, be stored
 * as `board.yml` beside a plan, be diffed between two runs, and be rendered
 * by a component that has never heard of the record it is describing. So
 * nothing here is a function, a React node, or a class instance — behaviour
 * arrives through {@link BoardProps.onAction} and the panel registry, keyed
 * by strings the JSON carries.
 */

export type Tone = "running" | "success" | "warning" | "error" | "info" | "muted"

/** A chip in a header or beside a row. */
export interface ChipSpec {
  label: string
  /** Renders a `BoundChip` instead of a `Badge`. Set `label` or this, not both. */
  bound?: Bound
  /**
   * The bound's swatch class — `bg-data-violet`. `BoundChip` ships no hues, so a
   * spec that names a bound and no swatch draws in the neutral.
   */
  swatch?: string
  tone?: Tone
  variant?: "default" | "outline" | "secondary" | "destructive"
  /**
   * Makes the chip the World the board reads, drawn as a `WorldChip`: its name,
   * and a click opens what it sees. Read-only — the board does not switch its
   * World here. The definition's link dispatches `onAction(world.action.id)`.
   * `label` is ignored; the World's `name` is the chip's text.
   */
  world?: WorldDefinitionData
}

/**
 * Something a person can do. The spec carries only what it is called and what
 * it means; **what it does arrives as `onAction(id)`**, because a function is
 * not JSON and a board that shipped callbacks in its data would not be one.
 */
export interface ActionSpec {
  id: string
  label?: string
  /** A key into {@link BoardProps.icons}. Unknown names render nothing. */
  icon?: string
  variant?: "default" | "outline" | "ghost" | "secondary" | "destructive"
  /** A set of mutually exclusive views — `Board` ⁄ `board.yml`. */
  options?: string[]
  /** Which option is active. Only with `options`. */
  value?: string
  /**
   * Draw `options` as a dropdown rather than a segmented switch — for a choice
   * among named records (`agent`), too many or too long to lay side by side.
   * Dispatches with `{ option }` exactly as the switch does.
   */
  picker?: boolean
  /**
   * Draw `options` as a menu behind this action's button — `⋯` opening
   * `Versions · Arguments · Export YAML`. A menu is a list of acts, not a
   * choice: nothing is selected and `value` is ignored. Dispatches with
   * `{ option }`, and `optionLabels` names each item. With an `icon`, the
   * button draws the icon alone and `label` is its accessible name.
   */
  menu?: boolean
  /**
   * What the reader sees for an option, by option. The option itself is what
   * dispatches, so a picker can show a name and send an id. An option with no
   * label shows as itself.
   */
  optionLabels?: Record<string, string>
  /**
   * An on/off setting — `Fit`. Set, the action draws as a labelled `Switch` in
   * this state and dispatches with `{ pressed }`, the state it is switched to.
   */
  pressed?: boolean
  disabled?: boolean
}

/** The record identity across the top — see `RecordHeader`. */
export interface HeaderSpec {
  /** The bar's height on the control scale: `lg` (default) tops a page, `md` a panel or a drawer. */
  size?: "md" | "lg"
  tone?: StatusDotProps["tone"]
  /** Outermost first; the last is the record this board is about. */
  crumbs: string[]
  /**
   * An action per crumb, by index — a crumb with one is a link back to the
   * record it names (`run:7d3184f1` above a step). `undefined` stays text.
   */
  crumbActions?: (string | undefined)[]
  /**
   * The last crumb opens a picker of its siblings — every step of a run. A
   * pick dispatches `action` with `{ itemId }`.
   */
  crumbMenu?: CrumbMenuSpec
  chips?: ChipSpec[]
  actions?: ActionSpec[]
  /**
   * The record's own description, on one line under the crumbs — see
   * `RecordDescription`. `More` shows the whole of it and {@link details}.
   */
  description?: string
  /** The record's facts, shown under the description by `More`. */
  details?: Array<{ label: string; value: string; mono?: boolean }>
}

/**
 * What is staged and not yet published — drawn as a `StagedBar` between the
 * header and the tabs, on every tab, while a draft is open. Absent draws nothing.
 */
export interface StagedSpec {
  items: Array<{ id: string; op: "add" | "remove" | "change"; name: string; note?: string }>
  /** Dispatched with `{ itemId }` by an item's `×`. Absent, the items carry none. */
  discardAction?: string
  /** Dispatched by `Discard all`. Absent, there is no `Discard all`. */
  discardAllAction?: string
  /** The shortcut that finishes the set — `⌘↵ publish`. */
  hint?: string
}

/** The siblings the last crumb can switch to. */
export interface CrumbMenuSpec {
  action: string
  /** The field's placeholder over the list — `Jump to a step`. */
  placeholder?: string
  items: Array<{
    id: string
    label: string
    /** Right-aligned, mono — a duration. */
    aside?: string
    tone?: StatusDotProps["tone"]
  }>
  /** The item the page is on. */
  selected?: string
}

/**
 * One tab of a board — its own bands under the shared header.
 *
 * Tabs are readings of one record, never other records: a spec with tabs is
 * still one document, which is why a saved report keeps every tab.
 */
export interface TabSpec<X extends ExtraPanels = Record<never, never>> {
  id: string
  label: string
  rows: RowSpec<X>[]
  /**
   * Nothing to read here yet — the tab draws dimmed with a lock and cannot be
   * picked. Why it is locked is said where the reader already is, not on the tab.
   */
  locked?: boolean
  /**
   * Drop the body padding, so the tab's one band meets the tab strip and the
   * page's edges — a canvas, which is a surface and not a card on one.
   */
  flush?: boolean
}

// ── panel options, one shape per built-in kind ──────────────────────────────
//
// Only the panels a board alone has. A table, a band of figures and a
// record are blocks — `table`, `grid`, `record` — drawn from the same JSON a
// conversation turn is; see `BlockPanelSpec`.

export interface JsonOptions {
  /** The document, as a string. Objects are stringified with 2-space indent. */
  value: string | Record<string, unknown>
  maxHeight?: number
}

export interface CodeOptions {
  value: string
  language?: "python" | "shell" | "javascript" | "json" | "cypher" | "yaml" | "plain"
  maxHeight?: number
  showLineNumbers?: boolean
}

export interface LogOptions {
  lines: Array<{
    time?: string
    level?: "info" | "warn" | "error" | "debug"
    source?: string
    message: string
  }>
  /** Overrides the `time · LEVEL · source · message` column widths. */
  columnTemplate?: string
}

/** One thing the engine wrote — a task started, a call made, a line logged. */
export interface EventSpec {
  id: string
  /** From the run's zero, in ms. */
  atMs: number
  level: "debug" | "info" | "warn" | "error"
  /** The engine's own word — `task_started`, `llm_call`, `retry_scheduled`. Drawn in its level's colour. */
  kind: string
  /** The task it belongs to, by key. */
  task?: string
  tookMs?: number
  message: string
  /** Everything else it carries, opened under the event in the tree. */
  fields?: Record<string, string>
}

/**
 * The run's event stream, read one of two ways. `log` is every event in
 * order, a page at a time, searched and narrowed by kind, task and level.
 * `tree` is the tasks as a tree, each task's own events under it before
 * the tasks it split into, an event opening into its fields.
 */
export interface EventsOptions {
  events: EventSpec[]
  layout?: "log" | "tree"
  /** The tasks, for `tree` — a task with no `parent` is a root. */
  tasks?: Array<{
    key: string
    parent?: string
    status: string
    summary?: string
    startMs?: number
    durationMs?: number
  }>
  /** Leave out the task column and its chip — a log already about one task. */
  hideTask?: boolean
  /** `log` only. Default `25`. */
  pageSize?: number
  /**
   * Dispatched with `{ panelId, value: <task key> }` when a row is picked — an
   * event's task, or the task itself in the tree. Absent, rows do not pick.
   */
  selectAction?: string
}

export interface ListOptions {
  items: Array<{
    id?: string
    tone?: StatusDotProps["tone"]
    icon?: string
    title: string
    /** Right-aligned fact — a duration, a size, a count. */
    meta?: string
    chip?: ChipSpec
    mono?: boolean
    /** Emits `onAction(this, { itemId })` when the row is picked. */
    action?: string
  }>
}

export interface ExchangeOptions {
  /** `PROMPT · 1,204 tokens` over a mono block, twice. */
  blocks: Array<{ label: string; value: string; language?: CodeOptions["language"] }>
}

export interface ParamsOptions {
  params: Array<{
    name: string
    type?: string
    source: "literal" | "argument" | "binding"
    value: string
    note?: string
    invalid?: boolean
    disabled?: boolean
  }>
  /** Emits `onAction(changeAction, { name, source, value })` on every edit. */
  changeAction?: string
}

export interface TextOptions {
  /** Plain paragraphs. No markdown — a board states facts, it does not write. */
  text: string
  tone?: "default" | "muted" | "success" | "warning" | "error" | "info"
  /** Renders inside an `Alert` rather than as a bare paragraph. */
  callout?: boolean
  actions?: ActionSpec[]
}

/**
 * A panel whose renderer is **not** built in — a canvas, a flow, a map.
 *
 * `@invana/canvas` is the reason this kind exists. The board does not
 * import it: the consumer registers a renderer for `kind: "canvas"` and the
 * spec carries only the data that renderer needs. That keeps PixiJS out of
 * every consumer that only wanted tiles and a log.
 */
export interface CustomOptions {
  [key: string]: unknown
}

/**
 * Kind → the options that kind reads.
 *
 * This map is what makes a spec **checkable**: a `gantt` panel whose task
 * carries a status the Gantt has never heard of is a compile error, not a band
 * that silently renders empty tracks. It did exactly that once, which is why
 * the map exists.
 */
export interface PanelOptionsByKind {
  json: JsonOptions
  code: CodeOptions
  exchange: ExchangeOptions
  log: LogOptions
  events: EventsOptions
  list: ListOptions
  params: ParamsOptions
  text: TextOptions
}

export type BuiltInPanelKind = keyof PanelOptionsByKind

export type PanelOptions =
  | PanelOptionsByKind[BuiltInPanelKind]
  | BlockOptionsByKind[BlockKind]
  | CustomOptions

// A built-in panel and a block never share a kind: the board would have to
// pick one, and the JSON would mean different things in a turn and a panel.
type Overlap = Extract<BuiltInPanelKind, BlockKind>
const builtInsAreNotBlocks: [Overlap] extends [never] ? true : false = true
void builtInsAreNotBlocks

/** Everything a panel carries apart from its kind and its options. */
export interface PanelBase {
  id?: string
  /**
   * The label bar over the panel. Every panel is drawn in a `PanelBox` — the
   * board frames what it draws, as an answer card frames a block — and
   * `title` only adds the bar. Without it the box frames its content alone.
   */
  title?: string
  /** The fact on the right of the box header. Ignored without a `title`. */
  aside?: string
  /** A chip on the right of the box header, instead of `aside`. */
  asideChip?: ChipSpec
  /**
   * Controls on the right of the box header, after `aside` — a reading of this
   * panel, such as a `Fit` toggle. Dispatched with `{ panelId }`.
   * Ignored without a `title`.
   */
  actions?: ActionSpec[]
  /** Fixed column width in px. Without it the panel takes an equal share. */
  width?: number
  /** Relative share of the row when several panels grow. Default `1`. */
  grow?: number
  /** Drop the box padding, so a table or a canvas meets the border. */
  flush?: boolean
  /**
   * One muted line under the panel — when its data was read, where, how long
   * it took (`10:42 · EU · H1 2026 · 41 ms`). The host words it; the board
   * draws it.
   */
  footer?: string
  /**
   * Controls at the right of the footer line — what the line itself opens, such
   * as `Read from`: where the data came from. Drawn at the footer's height,
   * an icon and a label each. Dispatched with `{ panelId }`. Ignored without a
   * `footer`.
   */
  footerActions?: ActionSpec[]
  /**
   * A warning about what the panel read, in the footer line after `footer` and
   * before `footerActions`, in the warning tone with an alert icon — `reads
   * Tmp_Route, deprecated`. It warns; it never stops the panel. Ignored without
   * a `footer`.
   */
  footerWarning?: string
  /**
   * The panel just arrived or just changed — a follow-up added it, or rewrote
   * it. Drawn as a chip in the header and an accent edge. The host clears it
   * once it is no longer news.
   */
  mark?: "added" | "changed"
  /**
   * This panel is the subject: the others on its board step back, readable and
   * still live. Nothing changes on the panel itself — a record or a bar inside
   * it is called out with the kind's own `highlight`, and the two combine. Any
   * number of panels may be focused; with none, the board draws as it always
   * has.
   */
  focus?: boolean
  /**
   * A `Maximise` button at the right of the header grows the panel — header,
   * body and footer — to the whole screen (the window, where the browser
   * refuses full screen), and `Restore` or Esc puts it back.
   * Only its size changes: the renderer stays mounted, so whatever a person did
   * inside it (a moved node, a sorted column, a picked bar) is still there.
   * Defaults to the renderer's own `expandable`, else `false`. Ignored without
   * a `title`: the button lives in the label bar.
   */
  expandable?: boolean
  /**
   * Its data is on its way: skeleton lines stand in for the body, and the
   * renderer is not mounted until it is. For a first read; a re-read keeps the
   * old body and says so in `footer`.
   */
  reading?: boolean
  /**
   * Where a block that returns a value stands — a `form`, a `confirm` — and the
   * value given. The consumer moves it on `reply`, as the API patches an ask
   * turn; unset, the block is open.
   */
  state?: AskState
  value?: unknown
  /**
   * **Nobody recorded this band** — draw why, instead of the panel.
   *
   * A rule of the board and not of each renderer, because every kind has
   * the same three ways of having nothing to draw and they are three different
   * facts: `unrecorded` (the document is written when the row settles),
   * `purged` (it existed and aged out) and `declared-none` (the step's contract
   * has no such output). A renderer left to decide for itself reaches for an
   * empty table, which claims the step returned an empty result.
   *
   * A panel with **no title and no options** is better left out of the spec
   * altogether — absence is for a band a reader expects to find.
   */
  absent?: {
    reason: "unrecorded" | "purged" | "declared-none"
    /** Overrides the word — the engine's own term where there is one. */
    label?: string
    /** Why, in the record's terms. */
    note?: string
  }
  /**
   * The one escape from JSON: a node rendered in place of a registered kind.
   *
   * It exists because a real surface always has one panel the schema has not
   * caught up with, and the alternative is a fork of the board. A spec that
   * uses it is no longer serialisable — which is the honest cost, and why it is
   * named after what it breaks rather than something comfortable like `content`.
   */
  render?: React.ReactNode
}

/** A panel of a kind the board ships. Its options are checked against the map. */
export type BuiltInPanelSpec = {
  [K in BuiltInPanelKind]: PanelBase & { kind: K; options: PanelOptionsByKind[K] }
}[BuiltInPanelKind]

/**
 * A block as a panel: its kind, and the options the same block reads in a
 * conversation turn — `{ kind: "timeseries", title: "Demand", options: { series } }`.
 * A kind the consumer registers itself is theirs, not the block's.
 */
export type BlockPanelSpec<X extends ExtraPanels = Record<never, never>> = {
  [K in Exclude<BlockKind, keyof X>]: PanelBase & { kind: K; options: BlockOptionsByKind[K] }
}[Exclude<BlockKind, keyof X>]

/**
 * The extra kinds a consumer registers — `{ canvas: CanvasOptions }`.
 *
 * A board's type is **parametrised by its registry**, which is the only way
 * the built-in kinds stay checked. The obvious design — a catch-all member with
 * `kind: string` — silently checks nothing: a union with one permissive member
 * accepts every object, so a `gantt` panel full of invalid statuses compiles
 * and renders empty tracks. It did. Hence this.
 */
export type ExtraPanels = Record<string, unknown>

export type RegisteredPanelSpec<X extends ExtraPanels> = {
  [K in keyof X & string]: PanelBase & { kind: K; options: X[K] }
}[keyof X & string]

/**
 * A panel. With no type argument this is the built-ins and nothing else, so a
 * `canvas` panel is a compile error until you say what its options are:
 *
 * ```ts
 * const spec: BoardSpec<{ canvas: { nodes: TaskNodeSpec[] } }> = { … }
 * ```
 *
 * For a spec arriving off the wire, where nothing can be checked anyway, use
 * {@link AnyBoardSpec}.
 */
export type PanelSpec<X extends ExtraPanels = Record<never, never>> =
  | BuiltInPanelSpec
  | BlockPanelSpec<X>
  | RegisteredPanelSpec<X>

export interface RowSpec<X extends ExtraPanels = Record<never, never>> {
  id?: string
  panels: PanelSpec<X>[]
  /** Pin the row's height in px — for a flow, which has no content height. */
  height?: number
  /**
   * Take the height the tab has left — a canvas, which has no content height
   * and no one right height either. Never less than `--spacing-board-fill`;
   * on a shorter board the body scrolls. Ignored with {@link height}.
   */
  fill?: boolean
  /** Gap between panels in px. Defaults to the board's `gap`. */
  gap?: number
}

export interface BoardSpec<X extends ExtraPanels = Record<never, never>> {
  /** For the document title and nothing else; the header draws the crumbs. */
  title?: string
  header?: HeaderSpec
  /** The staged set, as a bar under the header — see {@link StagedSpec}. */
  staged?: StagedSpec
  /** The bands. Ignored when `tabs` is set — each tab carries its own. */
  rows: RowSpec<X>[]
  /** Readings of the record, as a tab strip under the header. */
  tabs?: TabSpec<X>[]
  /** The active tab's `id`. Absent reads the first. */
  tab?: string
  /**
   * Dispatched with `{ option: <tab id> }` when a tab is picked. Absent, the
   * board keeps the tab itself — which is how a frozen report reads.
   */
  tabAction?: string
  /**
   * Controls on the right of the tab strip that apply to every tab — the
   * window a plan's numbers are read over. Ignored without `tabs`.
   */
  tabActions?: ActionSpec[]
  /**
   * One thing picked out of this board, read beside it — a task of a run
   * beside the run's tree. Its own board (header, tabs, bands) in a column on
   * the right, under this board's header, scrolling on its own, so the record
   * it was picked from stays in view. Absent, the body takes the full width.
   */
  inspector?: InspectorSpec<X>
  /** Gap between rows and between panels, in px. Default `12`. */
  gap?: number
}

/**
 * The column beside a board. Its header is drawn at `md`, as a panel's is; an
 * `inspector` inside it is ignored — one record beside another, never a chain.
 */
export interface InspectorSpec<X extends ExtraPanels = Record<never, never>> {
  spec: BoardSpec<X>
  /** In px. Default `440`. */
  width?: number
}

/** What `onAction` is told, beyond the action's own id. */
export interface ActionContext {
  panelId?: string
  /** Set by `list`'s row select and a crumb or staged item. */
  itemId?: string
  /** Set by `params` on an edit. */
  param?: { name: string; source: string; value: string }
  /** Set by a segmented action — which option was picked. */
  option?: string
  /** Set by a switch action — the state it was switched to. */
  pressed?: boolean
  /** Set by `trace`'s row select — the step a reader picked out of a run. */
  stepId?: string
  /** Set by `lens`'s row select — the lens a reader picked, by name. */
  lens?: string
  /** Set by a block panel — what its action carries: a row's key, a form's values. */
  value?: unknown
  /** Set by `BoardPages` — the page a pick, a close or a board's own action came from. */
  pageId?: string
}

export interface PanelRendererProps<O = PanelOptions> {
  /**
   * The panel's own fields. Not a `PanelSpec` — a renderer reads `id`, `title`
   * and `kind`, and receives its options separately and already narrowed, so
   * tying it to the spec union would make every renderer generic for nothing.
   */
  panel: PanelBase & { kind: string }
  options: O
  onAction: (actionId: string, ctx?: ActionContext) => void
  icons: Record<string, React.ComponentType<{ className?: string }>>
  /**
   * The board's own gap, in px.
   *
   * Passed down so a panel that lays out a grid of its own — the tile strip —
   * keeps the surface's rhythm instead of inventing a second one. A board
   * whose bands sit 12px apart and whose tiles sit 6px apart reads as two
   * grids that happen to share a page.
   */
  gap: number
}

// `any`, not `unknown`: a registry holds renderers for many option shapes, and
// a renderer typed on its own options is not assignable to one on `unknown`.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type PanelRenderer<O = any> = React.ComponentType<PanelRendererProps<O>> & {
  /**
   * The default for a panel of this kind that sets no `expandable` — a canvas
   * renderer sets it `true`, so every canvas on a board can be maximised.
   */
  expandable?: boolean
}

/** Kind → renderer. Consumer entries win over the built-ins. */
export type PanelRegistry = Record<string, PanelRenderer>

export interface BoardProps<X extends ExtraPanels = Record<never, never>>
  extends React.HTMLAttributes<HTMLDivElement> {
  spec: BoardSpec<X>
  /**
   * Everything a person can do. Called with the action's `id` from the spec and
   * whatever context the panel had — see {@link ActionContext}.
   */
  onAction?: (actionId: string, ctx?: ActionContext) => void
  /**
   * Extra panel kinds, merged over the built-ins. This is where
   * `@invana/canvas` arrives: `{ canvas: MyFlowPanel }`.
   */
  registry?: PanelRegistry
  /** Icon names the spec may use. Unknown names render nothing. */
  icons?: Record<string, React.ComponentType<{ className?: string }>>
  /**
   * Patches to `spec` as they arrive — a panel's block streaming by the same
   * patch a conversation streams it by (`patch-panel`), or its own fields
   * moving (`update-panel`). The board draws `spec` with them applied; a new
   * `spec` starts over from it. Sources and their rules are the block stream's:
   * `fromNdjson`, `fromEventSource`, a generator, or `playScript`, or a
   * function `(signal) => source` kept stable.
   */
  stream?: SpecStream<BoardPatch>
  /** The stream ended; the spec as it left it. */
  onStreamEnd?: (spec: BoardSpec<X>) => void
  /** A patch did not apply, or the source failed. The stream stops there. */
  onStreamError?: (error: unknown) => void
}

/**
 * A spec whose panel kinds are not known at compile time — one fetched from an
 * API, or read from a `board.yml`. Nothing about it is checked, which is
 * the truth about JSON off the wire rather than a weakness of the type.
 */
export type AnyBoardSpec = BoardSpec<Record<string, CustomOptions>>

/** One page of a {@link BoardPagesSpec}: its tab, and the board behind it. */
export interface BoardPageSpec<X extends ExtraPanels = Record<never, never>> {
  id: string
  title: string
  /** A key into {@link BoardPagesProps.icons}. Unknown names render nothing. */
  icon?: string
  disabled?: boolean
  /** Draws an `×` on the tab, dispatching `closeAction`. Only with `closeAction`. */
  closable?: boolean
  board: BoardSpec<X>
}

/**
 * Several boards behind one tab strip — the open boards of a shell. Like a
 * board's own tabs, the pick is the strip's to keep until the spec names
 * `selectAction`; then it is reported with `{ pageId }` and `active` is the host's.
 */
export interface BoardPagesSpec<X extends ExtraPanels = Record<never, never>> {
  pages: BoardPageSpec<X>[]
  /** The page shown. Defaults to the first; `null` shows none, and the strip's `empty` in its place. */
  active?: string | null
  /** Dispatched with `{ pageId }` when a tab is picked. */
  selectAction?: string
  /** Dispatched with `{ pageId }` by a closable tab's `×`. */
  closeAction?: string
  /** Draws a `+` that dispatches this. Absent, there is no `+`. */
  addAction?: string
  /** The `+`'s tooltip — `New board`. */
  addLabel?: string
  /** Where the tabs sit: over the boards (default) or under them, as a spreadsheet's do. */
  tabPosition?: "top" | "bottom"
  /** Which end of the strip the prev / next / `+` buttons dock at. Default `end`. */
  pagerPosition?: "start" | "end"
}

export interface BoardPagesProps<X extends ExtraPanels = Record<never, never>> {
  spec: BoardPagesSpec<X>
  /** Every page's actions and the strip's own, told apart by `pageId`. */
  onAction?: (actionId: string, ctx?: ActionContext) => void
  registry?: PanelRegistry
  icons?: Record<string, React.ComponentType<{ className?: string }>>
  /** What shows under the tabs while `spec.active` is `null`: the host's own empty state. */
  empty?: React.ReactNode
  className?: string
}
