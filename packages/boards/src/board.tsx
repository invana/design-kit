import * as React from "react"
import { useStreamedSpec } from "@invana/blocks"
import {
  AbsenceNote,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  PanelBox,
  RecordHeader,
  Skeleton,
  StatusDot,
  TabbedPanel,
  cn,
} from "@invana/ui"
import { Check, ChevronDown, Lock, Maximize2, Minimize2, TriangleAlert } from "lucide-react"

import { SpecActions, SpecChip, SpecChips } from "./chips"
import { PanelHeaderContext } from "./panel-header"
import { RecordDescription } from "./parts/record-description"
import { StagedBar } from "./parts/staged-bar"
import { resolveRegistry } from "./registry"
import { applyBoardPatches } from "./stream"
import type {
  ActionContext,
  BoardProps,
  ExtraPanels,
  HeaderSpec,
  PanelRegistry,
  PanelSpec,
  RowSpec,
  StagedSpec,
} from "./types"

/**
 * Which panel of this board fills the window — one at a time, so a second
 * cannot open under the first. `null` outside a board's render.
 */
const ExpandedPanelContext = React.createContext<{
  id: string | null
  set: (id: string | null) => void
} | null>(null)

/** Inside the renderer every spec is the widest one — the types guard authors, not the walk. */
type AnyPanel = PanelSpec<Record<string, unknown>>
type AnyRow = RowSpec<Record<string, unknown>>

/**
 * A band nobody recorded is **absent, not zero** (SR34).
 *
 * `unrecorded` is the one reason that removes the panel outright: an empty
 * Artifacts box says the step produced no files, while no box at all says
 * nobody wrote the record. The other two are facts worth drawing — `purged`
 * means it existed and aged out (O6), `declared-none` that the step's contract
 * has no such output — so those keep their band and say so inside it.
 */
function isDropped(panel: AnyPanel) {
  return panel.absent?.reason === "unrecorded"
}

/**
 * A panel that names a kind nothing can draw.
 *
 * Shown rather than skipped. A board is data that outlives the code reading
 * it, so a spec written against a newer schema will arrive here eventually —
 * and a silently missing band is a worse bug than a visible one, because the
 * reader draws conclusions from a board they believe is complete.
 */
function UnknownPanel({ kind }: { kind: string }) {
  return (
    <div className="border border-dashed border-border p-3 text-sm text-muted-foreground">
      No renderer for panel kind <span className="font-mono">{kind}</span>. Register one, or
      remove it from the spec.
    </div>
  )
}

function Panel({
  panel,
  registry,
  onAction,
  icons,
  gap,
  fill,
}: {
  panel: AnyPanel
  registry: PanelRegistry
  onAction: (id: string, ctx?: ActionContext) => void
  icons: Record<string, React.ComponentType<{ className?: string }>>
  gap: number
  /** The row fills the board's height, so the panel's body does too. */
  fill?: boolean
}) {
  const Renderer = registry[panel.kind]
  const [slot, setSlot] = React.useState<HTMLElement | null>(null)

  // Maximise is only a change of size: the same element turns `fixed` over the
  // window and asks the browser for the whole screen, so the renderer is never
  // remounted and keeps everything a person did in it. A placeholder of the
  // panel's size holds its place in the row, so nothing behind it reflows while
  // it is out, or jumps when it comes back.
  const uid = React.useId()
  const board = React.useContext(ExpandedPanelContext)
  const expanded = board?.id === uid
  const frameRef = React.useRef<HTMLDivElement>(null)
  const toggleRef = React.useRef<HTMLButtonElement>(null)
  const [held, setHeld] = React.useState<number | null>(null)
  const setExpanded = React.useCallback(
    (on: boolean) => {
      if (!board) return
      const frame = frameRef.current
      if (on) {
        setHeld(frame?.offsetHeight ?? null)
        // Asked inside the click that opened it: the browser grants full screen
        // only to a gesture. Refused (an iframe without `allow="fullscreen"`,
        // iPhone Safari), the panel still fills the window.
        frame?.requestFullscreen?.().catch(() => {})
      } else if (frame && document.fullscreenElement === frame) {
        document.exitFullscreen().catch(() => {})
      }
      board.set(on ? uid : null)
    },
    [board, uid],
  )
  const expandable = panel.title != null && (panel.expandable ?? Renderer?.expandable ?? false)

  React.useEffect(() => {
    if (!expanded) return
    // The same button reads Restore while out and Maximise once back; focus returns to it.
    const toggle = toggleRef.current
    const frame = frameRef.current
    frame?.focus({ preventScroll: true })
    // Esc puts it back, unless something inside used it first — a menu
    // closing, a canvas clearing its selection. In full screen the browser
    // takes Esc to leave it, so leaving full screen puts the panel back too.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) setExpanded(false)
    }
    let entered = document.fullscreenElement === frame
    const onScreen = () => {
      if (document.fullscreenElement === frame) entered = true
      else if (entered) setExpanded(false)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("fullscreenchange", onScreen)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("fullscreenchange", onScreen)
      if (frame && document.fullscreenElement === frame) document.exitFullscreen().catch(() => {})
      toggle?.focus({ preventScroll: true })
    }
  }, [expanded, setExpanded])

  // Absence outranks the renderer: a band nobody recorded says which kind of
  // nothing it is, and never draws an empty one of itself. A panel still
  // reading draws skeleton lines, and mounts no renderer, until its data is in.
  const body = panel.absent ? (
    <AbsenceNote reason={panel.absent.reason} label={panel.absent.label}>
      {panel.absent.note}
    </AbsenceNote>
  ) : panel.reading ? (
    <PanelReading fill={fill} />
  ) : panel.render ?? (
    Renderer ? (
      <Renderer
        panel={panel}
        options={(panel.options ?? {}) as never}
        onAction={onAction}
        icons={icons}
        gap={gap}
      />
    ) : (
      <UnknownPanel kind={panel.kind} />
    )
  )

  const style: React.CSSProperties = panel.width
    ? { width: panel.width, flexShrink: 0 }
    : { flexGrow: panel.grow ?? 1, flexBasis: 0, minWidth: 0 }

  const asideOf = () =>
        panel.actions?.length ? (
          <span className="flex items-center gap-2">
            {panel.asideChip ? <SpecChip chip={panel.asideChip} /> : panel.aside}
            <SpecActions
              actions={panel.actions}
              onAction={onAction}
              icons={icons}
              ctx={{ panelId: panel.id }}
            />
          </span>
        ) : panel.asideChip ? (
          <SpecChip chip={panel.asideChip} />
        ) : (
          panel.aside
        )

  // Every panel is framed, as an answer card frames every block: the same JSON
  // draws the same in either shell. `title` adds the label bar, nothing more.
  // The bar's right end also holds a slot: icon actions the renderer puts there
  // itself (`PanelHeaderActions`), after the spec's own.
  const hasHeader = panel.title != null
  const header = React.useMemo(
    () => ({ hasHeader, slot, expanded, setExpanded: board ? setExpanded : null }),
    [hasHeader, slot, expanded, board, setExpanded],
  )
  return (
    <PanelHeaderContext.Provider value={header}>
    {expanded ? <div aria-hidden style={{ ...style, height: held ?? undefined }} /> : null}
    <PanelBox
      ref={frameRef}
      title={panel.title}
      aside={
        <span className="flex items-center gap-2">
          {panel.mark ? <SpecChip chip={{ label: MARK_LABEL[panel.mark], tone: "info" }} /> : null}
          {asideOf()}
          <span ref={setSlot} className="flex items-center gap-0.5 empty:hidden" />
          {expandable || expanded ? (
            <Button
              ref={toggleRef}
              variant="ghost"
              size="icon-xs"
              aria-label={expanded ? "Restore" : "Maximise"}
              title={expanded ? "Restore (Esc)" : "Maximise"}
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? <Minimize2 /> : <Maximize2 />}
            </Button>
          ) : null}
        </span>
      }
      footer={
        panel.footer != null && (panel.footerActions?.length || panel.footerWarning) ? (
          <span className="flex min-w-0 flex-1 items-center gap-2">
            <span className="min-w-0 flex-1 truncate">{panel.footer}</span>
            {panel.footerWarning ? (
              <span role="status" className="flex shrink-0 items-center gap-1 text-warning">
                <TriangleAlert aria-hidden className="size-3" />
                {panel.footerWarning}
              </span>
            ) : null}
            {(panel.footerActions ?? []).map((action) => {
              const Icon = action.icon ? icons[action.icon] : undefined
              return (
                <Button
                  key={action.id}
                  variant={action.variant ?? "ghost"}
                  size="xs"
                  disabled={action.disabled}
                  className="-mr-1.5 text-xs"
                  onClick={() => onAction(action.id, { panelId: panel.id })}
                >
                  {Icon ? <Icon /> : null}
                  {action.label ?? action.id}
                </Button>
              )
            })}
          </span>
        ) : (
          panel.footer
        )
      }
      flush={(panel.flush && !panel.reading) || panel.absent != null}
      fill={fill || expanded}
      // In a fill row the box stretches to the row, its body growing into it: a
      // percentage height cannot resolve against a row sized by flex-grow, and
      // any set height would switch the row's stretch off.
      className={cn(
        fill && "h-auto",
        panel.mark && "border-info",
        // Over the window, above the board; opaque even while a focused sibling recedes the rest.
        expanded && "fixed inset-0 z-50 h-auto rounded-none border-0 !opacity-100 outline-none",
      )}
      bodyClassName={cn(expanded && "overflow-auto")}
      style={expanded ? undefined : style}
      tabIndex={expanded ? -1 : undefined}
      role={expanded ? "dialog" : undefined}
      aria-modal={expanded || undefined}
      aria-label={expanded && typeof panel.title === "string" ? panel.title : undefined}
      data-expanded={expanded ? "" : undefined}
      data-focusable=""
      data-focused={panel.focus ? "" : undefined}
      aria-current={panel.focus ? "step" : undefined}
    >
      {body}
    </PanelBox>
    </PanelHeaderContext.Provider>
  )
}

const MARK_LABEL = { added: "Added", changed: "Changed" } as const

/** Skeleton lines for a panel whose data is on its way; in a fill row they take its height. */
function PanelReading({ fill }: { fill?: boolean }) {
  return fill ? (
    <Skeleton className="min-h-0 flex-1" aria-label="Reading" />
  ) : (
    <div className="flex flex-col gap-2" aria-label="Reading">
      <Skeleton className="h-3 w-3/4" />
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-5/6" />
    </div>
  )
}

function Row({
  row,
  gap,
  registry,
  onAction,
  icons,
}: {
  row: AnyRow
  gap: number
  registry: PanelRegistry
  onAction: (id: string, ctx?: ActionContext) => void
  icons: Record<string, React.ComponentType<{ className?: string }>>
}) {
  return (
    <div
      // A row with a height keeps it when the board scrolls; without `shrink-0` a tall
      // board squeezes it, and a body with no height of its own (a canvas) to nothing.
      className={cn(
        "flex min-w-0 items-stretch",
        row.fill && row.height == null && "min-h-board-fill flex-1",
        row.height != null && "shrink-0",
      )}
      style={{ gap: row.gap ?? gap, height: row.height }}
    >
      {row.panels.filter((panel) => !isDropped(panel as AnyPanel)).map((panel, i) => (
        <Panel
          key={panel.id ?? i}
          panel={panel}
          registry={registry}
          onAction={onAction}
          icons={icons}
          gap={gap}
          fill={!!row.fill}
        />
      ))}
    </div>
  )
}

/**
 * A board, assembled from JSON.
 *
 * The spec says what bands there are, what kind each one is and what data it
 * carries; this decides nothing except layout. That split is the point — the
 * same component renders a run, a step, a plan and a draft, and adding a
 * seventh surface is a new document rather than a new screen.
 *
 * **Behaviour is not in the spec.** Actions carry an `id` and arrive back
 * through `onAction`; a gantt row's pick, a list row's click and a
 * parameter edit all come through the same seam. So a spec can be fetched,
 * stored beside a plan as `board.yml`, diffed between two runs, and handed
 * to a renderer that has never heard of the record it describes.
 *
 * **It owns one scroller.** The body scrolls; no band does. A `PanelBox` is
 * content-height by construction, which is what keeps twenty of them in a
 * column from becoming twenty scroll regions.
 *
 * **It takes the space it is given.** The board is the full height and width
 * of its parent, never of the window: a shell's region between its header and
 * footer, or a page that is the whole viewport. A `fill` row takes what the
 * other rows leave, down to `--spacing-board-fill`; below that the body scrolls.
 */
export function Board<X extends ExtraPanels = Record<never, never>>({
  spec: given,
  onAction,
  registry: extraRegistry,
  icons = {},
  stream,
  onStreamEnd,
  onStreamError,
  className,
  ...props
}: BoardProps<X>) {
  // Read as every shell reads its stream: a block's, a conversation's.
  const { live: spec } = useStreamedSpec(given, stream, applyBoardPatches<X>, {
    onEnd: onStreamEnd,
    onError: onStreamError,
  })
  const registry = React.useMemo(() => resolveRegistry(extraRegistry), [extraRegistry])
  const gap = spec.gap ?? 12
  const emit = React.useCallback(
    (id: string, ctx?: ActionContext) => onAction?.(id, ctx),
    [onAction],
  )
  const tabs = spec.tabs?.length ? spec.tabs : null
  const inspector = spec.inspector
  // Uncontrolled unless the spec names an action — a frozen report still
  // switches tabs, it just has nobody to tell.
  const [ownTab, setOwnTab] = React.useState(spec.tab ?? tabs?.[0]?.id)
  const [expandedId, setExpandedId] = React.useState<string | null>(null)
  const expandedPanel = React.useMemo(() => ({ id: expandedId, set: setExpandedId }), [expandedId])
  const activeTab = spec.tabAction ? (spec.tab ?? tabs?.[0]?.id) : ownTab

  const body = (rows: AnyRow[], flush?: boolean) => (
    <div
      // The scope of a focus: a focused panel here recedes the others here, never another board's.
      data-focus-scope=""
      className={cn("flex min-h-0 flex-1 flex-col overflow-y-auto", !flush && "p-3")}
      style={{ gap }}
    >
      {rows
        .filter((row) => row.panels.some((panel) => !isDropped(panel as AnyPanel)))
        .map((row, i) => (
          <Row
            key={row.id ?? i}
            row={row}
            gap={gap}
            registry={registry}
            onAction={emit}
            icons={icons}
          />
        ))}
    </div>
  )

  const main = tabs ? (
    <TabbedPanel
      className="min-h-0 flex-1 border-0 bg-transparent shadow-none"
      bodyClassName="flex min-h-0 flex-col"
      activeTab={activeTab}
      onTabChange={(value) =>
        spec.tabAction ? emit(spec.tabAction, { option: value }) : setOwnTab(value)
      }
      headerContent={
        spec.tabActions?.length ? (
          <SpecActions actions={spec.tabActions} onAction={emit} icons={icons} />
        ) : undefined
      }
      tabs={tabs.map((tab) => ({
        value: tab.id,
        label: tab.label,
        icon: tab.locked ? Lock : undefined,
        disabled: tab.locked,
        content: body(tab.rows as AnyRow[], tab.flush),
      }))}
    />
  ) : (
    body(spec.rows as AnyRow[])
  )

  return (
    <ExpandedPanelContext.Provider value={expandedPanel}>
    <div className={cn("flex h-full min-h-0 w-full min-w-0 flex-col bg-background", className)} {...props}>
      {spec.header ? <SpecHeader header={spec.header} onAction={emit} icons={icons} /> : null}
      {spec.header?.description != null || spec.header?.details?.length ? (
        <RecordDescription description={spec.header.description} details={spec.header.details} />
      ) : null}
      {spec.staged ? <SpecStaged staged={spec.staged} onAction={emit} /> : null}

      {inspector ? (
        <div className="flex min-h-0 flex-1">
          <div className="flex min-h-0 min-w-0 flex-1 flex-col">{main}</div>
          <Board
            className="border-l border-border"
            style={{ width: inspector.width ?? 440, flexShrink: 0 }}
            spec={{
              ...inspector.spec,
              inspector: undefined,
              header: inspector.spec.header && { size: "md", ...inspector.spec.header },
            }}
            onAction={emit}
            registry={extraRegistry}
            icons={icons}
          />
        </div>
      ) : (
        main
      )}
    </div>
    </ExpandedPanelContext.Provider>
  )
}

/** The staged set, from its spec — each act dispatched by id. */
function SpecStaged({
  staged,
  onAction,
}: {
  staged: StagedSpec
  onAction: (id: string, ctx?: ActionContext) => void
}) {
  const { discardAction, discardAllAction } = staged
  return (
    <StagedBar
      items={staged.items}
      hint={staged.hint}
      onDiscard={discardAction ? (id) => onAction(discardAction, { itemId: id }) : undefined}
      onDiscardAll={discardAllAction ? () => onAction(discardAllAction) : undefined}
    />
  )
}

/**
 * The header, from its spec: a crumb with an action is a link back, and the
 * last crumb can open a picker of its siblings.
 */
function SpecHeader({
  header,
  onAction,
  icons,
}: {
  header: HeaderSpec
  onAction: (id: string, ctx?: ActionContext) => void
  icons: Record<string, React.ComponentType<{ className?: string }>>
}) {
  const last = header.crumbs.length - 1
  const crumbs = header.crumbs.map((crumb, i): React.ReactNode => {
    const action = header.crumbActions?.[i]
    if (i === last && header.crumbMenu) {
      const menu = header.crumbMenu
      return (
        <DropdownMenu key={i}>
          <DropdownMenuTrigger className="inline-flex items-center gap-1 hover:text-primary focus-visible:outline-none">
            {crumb}
            <ChevronDown className="size-3.5 text-muted-foreground" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="max-h-96 min-w-64 overflow-y-auto">
            {menu.placeholder ? (
              <div className="px-2 py-1 text-sm text-muted-foreground">{menu.placeholder}</div>
            ) : null}
            {menu.items.map((item) => (
              <DropdownMenuItem
                key={item.id}
                onSelect={() => onAction(menu.action, { itemId: item.id })}
                className={cn(item.id === menu.selected && "bg-accent")}
              >
                {item.tone ? <StatusDot tone={item.tone} /> : null}
                <span className="min-w-0 flex-1 truncate font-mono">{item.label}</span>
                {item.aside ? (
                  <span className="font-mono text-sm text-muted-foreground tabular-nums">
                    {item.aside}
                  </span>
                ) : null}
                {item.id === menu.selected ? (
                  <Check className="size-3.5 text-primary" />
                ) : (
                  <span className="size-3.5" />
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )
    }
    return action ? (
      <button
        key={i}
        type="button"
        className="hover:text-primary hover:underline focus-visible:outline-none"
        onClick={() => onAction(action)}
      >
        {crumb}
      </button>
    ) : (
      crumb
    )
  })

  return (
    <RecordHeader
      size={header.size}
      tone={header.tone}
      crumbs={crumbs}
      chips={<SpecChips chips={header.chips} onAction={onAction} />}
      actions={<SpecActions actions={header.actions} onAction={onAction} icons={icons} />}
    />
  )
}
