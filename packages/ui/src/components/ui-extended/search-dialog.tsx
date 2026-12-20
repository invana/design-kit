import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { Command as CommandPrimitive } from "cmdk"
import { ChevronDown, Search, X } from "lucide-react"

import { cn } from "../../lib/utils"
import { DialogOverlay, DialogPortal } from "../ui/dialog"
import { Kbd } from "../ui/kbd"

/**
 * A search sheet that opens on the reader's recent work and finds the rest by name:
 * a large input, a row of filters, cards to jump back in, results in groups with a
 * preview beside them, and the keys at the foot. It knows nothing of what it searches:
 * the host fetches, filters, ranks and counts, and the list never filters on its own.
 *
 *     <SearchDialog open={open} onOpenChange={setOpen} value={active} onValueChange={setActive}>
 *       <SearchDialogInput value={q} onValueChange={setQ} chip={kind && { label: "Boards" }} onChipRemove={clear} />
 *       <SearchFilters items={filters} value={kind} onValueChange={setKind} />
 *       <SearchList header={<SearchCards heading="Jump back in" items={recent.slice(0, 4)} onSelect={open} />}
 *                   preview={<SearchPreview title="Hub routes" detail="Board · airways" />}>
 *         <SearchGroup heading="Recent">
 *           <SearchItem value="board:1" icon={LayoutGrid} title="Hub routes" detail="Board · airways" meta="4m" onSelect={open} />
 *         </SearchGroup>
 *       </SearchList>
 *       <SearchFooter hints={[{ keys: ["↵"], label: "Open" }]} />
 *     </SearchDialog>
 *
 * ↑ and ↓ move through the cards and the rows in order; ↑ from the first reaches the
 * filters, where ← and → pick one and ↓ returns to the input.
 *
 * It is the plain layer: it knows no shortcut beyond that. Tab, 1–4, ⌘↵, ⌘D and the rest are
 * `SearchPalette`'s, which is built on these pieces.
 */

export interface SearchDialogProps {
  open: boolean
  /** `false` when Escape or the overlay closes it. */
  onOpenChange: (open: boolean) => void
  /** The highlighted card or row, by its `value`; the host draws its preview. */
  value?: string
  onValueChange?: (value: string) => void
  /** Read to screen readers as the dialog's name. */
  label?: string
  /** Every key pressed inside, before the sheet's own handling: a layer above adds shortcuts here. */
  onKeyDown?: (e: React.KeyboardEvent<HTMLDivElement>) => void
  /** Every click inside, first: a layer above reads the modifier keys held. */
  onClickCapture?: (e: React.MouseEvent<HTMLDivElement>) => void
  /** On the sheet: its width, its place. */
  className?: string
  children: React.ReactNode
}

const focusTab = (root: HTMLElement | null) =>
  root?.querySelector<HTMLElement>('[data-slot="search-filters"] [aria-selected="true"]')?.focus()

export function SearchDialog({
  open,
  onOpenChange,
  value,
  onValueChange,
  label = "Search",
  onKeyDown: onKey,
  onClickCapture,
  className,
  children,
}: SearchDialogProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    onKey?.(e)
    if (e.defaultPrevented || e.key !== "ArrowUp") return
    const first = ref.current?.querySelector("[cmdk-item]")
    if (first?.getAttribute("data-selected") === "true" && ref.current?.querySelector('[data-slot="search-filters"]')) {
      e.preventDefault()
      focusTab(ref.current)
    }
  }
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay />
        <DialogPrimitive.Content
          ref={ref}
          aria-describedby={undefined}
          onOpenAutoFocus={(e) => {
            e.preventDefault()
            ref.current?.querySelector<HTMLElement>("[cmdk-input]")?.focus()
          }}
          className={cn(
            "fixed left-1/2 top-[120px] z-50 flex w-[calc(100%-2rem)] max-w-[780px] -translate-x-1/2 flex-col border border-border bg-popover text-popover-foreground shadow-2xl outline-none",
            className
          )}
        >
          <DialogPrimitive.Title className="sr-only">{label}</DialogPrimitive.Title>
          <CommandPrimitive
            label={label}
            shouldFilter={false}
            value={value}
            onValueChange={onValueChange}
            onKeyDown={onKeyDown}
            onClickCapture={onClickCapture}
            className="flex min-h-0 flex-col"
          >
            {children}
          </CommandPrimitive>
        </DialogPrimitive.Content>
      </DialogPortal>
    </DialogPrimitive.Root>
  )
}

/** A filter shown as a chip in the input: the kind the search is narrowed to. */
export interface SearchChip {
  label: string
  /** A lucide icon (or any component), drawn at 12px before the label. */
  icon?: React.ElementType
}

export interface SearchDialogInputProps {
  value: string
  /** Receives the raw string. */
  onValueChange: (value: string) => void
  placeholder?: string
  chip?: SearchChip | null
  /** The chip's × was pressed, or ⌫ in an empty input. */
  onChipRemove?: () => void
  /** After the input: a scope picker, say. An `esc` hint is always last. */
  trailing?: React.ReactNode
}

export function SearchDialogInput({
  value,
  onValueChange,
  placeholder = "Search…",
  chip,
  onChipRemove,
  trailing,
}: SearchDialogInputProps) {
  const ChipIcon = chip?.icon
  return (
    <div className="flex h-15 items-center gap-3 border-b border-border px-4">
      <Search aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
      {chip ? (
        <span className="inline-flex h-[26px] shrink-0 items-center gap-1.5 rounded-control border border-border bg-secondary px-2 text-secondary-foreground [&_svg]:size-3">
          {ChipIcon ? <ChipIcon aria-hidden="true" /> : null}
          {chip.label}
          {onChipRemove ? (
            <button
              type="button"
              aria-label={`Remove the ${chip.label} filter`}
              onClick={onChipRemove}
              className="inline-flex rounded-control text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <X aria-hidden="true" />
            </button>
          ) : null}
        </span>
      ) : null}
      <CommandPrimitive.Input
        value={value}
        onValueChange={onValueChange}
        placeholder={placeholder}
        onKeyDown={(e) => {
          if (e.key === "Backspace" && value === "" && chip && onChipRemove) onChipRemove()
        }}
        className="h-full min-w-0 flex-1 bg-transparent text-2xl caret-primary outline-none placeholder:text-muted-foreground"
      />
      {trailing}
      <Kbd className="font-mono text-xs">esc</Kbd>
    </div>
  )
}

export interface SearchScopeProps {
  /** What the search covers: `In airways`. */
  label: React.ReactNode
  /** Opens the host's picker for another scope. Leave it out for a fixed scope. */
  onClick?: () => void
}

/**
 * The scope chip at the right of the input: where the search looks (`In airways ▾`). Pass it to
 * `SearchDialogInput`'s `trailing`, or to `SearchPalette`'s `scope`.
 */
export function SearchScope({ label, onClick }: SearchScopeProps) {
  return (
    <button
      type="button"
      data-slot="search-scope"
      onClick={onClick}
      className="inline-flex h-control-sm shrink-0 items-center gap-1 rounded-control border border-border bg-card px-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring [&_svg]:size-3"
    >
      {label}
      {onClick ? <ChevronDown aria-hidden="true" /> : null}
    </button>
  )
}

/** One filter: a kind of thing to search. */
export interface SearchFilterItem {
  value: string
  label: string
  /** How many results this kind has for the typed text; drawn beside the label. */
  count?: number
  /** The text that picks it when typed at the start (`b:`); drawn when there is no count. */
  prefix?: string
  /** Drawn in the input's chip when this filter is the one chosen. */
  icon?: React.ElementType
}

/**
 * Reads a filter prefix typed at the start of the input: `b: hub` is the filter whose `prefix`
 * is `b:`, with `hub` left to search. `null` when the text starts with no known prefix.
 */
export function readSearchPrefix(
  text: string,
  items: SearchFilterItem[]
): { filter: string; query: string } | null {
  const found = /^([a-z]):\s?/i.exec(text)
  if (!found) return null
  const prefix = `${found[1].toLowerCase()}:`
  const item = items.find((i) => i.prefix?.toLowerCase() === prefix)
  return item ? { filter: item.value, query: text.slice(found[0].length) } : null
}

export interface SearchFiltersProps {
  items: SearchFilterItem[]
  value: string
  onValueChange: (value: string) => void
}

/** The row of filters under the input; ← → move between them, ↓ returns to the input. */
export function SearchFilters({ items, value, onValueChange }: SearchFiltersProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  // A filter changed by typing `b:` or removing the chip must not leave focus on another tab.
  React.useEffect(() => {
    const el = ref.current
    const on = el?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (el && on && el.contains(document.activeElement) && document.activeElement !== on) on.focus()
  }, [value])
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const at = items.findIndex((i) => i.value === value)
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0
    if (step) {
      e.preventDefault()
      const next = items[(at + step + items.length) % items.length]
      onValueChange(next.value)
      requestAnimationFrame(() => focusTab(e.currentTarget.closest('[role="dialog"]')))
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      e.currentTarget.closest('[role="dialog"]')?.querySelector<HTMLElement>("[cmdk-input]")?.focus()
    }
  }
  return (
    <div
      ref={ref}
      role="tablist"
      aria-label="Search in"
      data-slot="search-filters"
      onKeyDown={onKeyDown}
      className="flex flex-wrap items-center gap-1 border-b border-border px-3 py-1.5"
    >
      {items.map((item) => {
        const on = item.value === value
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onValueChange(item.value)}
            className={cn(
              "inline-flex h-6 items-center gap-1.5 rounded-control px-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
              on && "bg-secondary font-semibold text-foreground shadow-[inset_0_-2px_0_var(--color-primary)]"
            )}
          >
            {item.label}
            {item.count !== undefined ? (
              <span className="font-normal text-muted-foreground">{item.count}</span>
            ) : item.prefix ? (
              <span className="font-mono text-xs font-normal text-muted-foreground">{item.prefix}</span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}

export interface SearchListProps {
  /** Above the groups, the full width: the cards to jump back in. */
  header?: React.ReactNode
  /** Beside the groups, the list's full height: the highlighted item's preview, kept in view as the list scrolls. Hidden on a narrow screen. */
  preview?: React.ReactNode
  /** Shown when there are no groups to show. */
  empty?: React.ReactNode
  children?: React.ReactNode
}

/** The scrolling list: the cards, then the groups with the preview beside them. */
export function SearchList({ header, preview, empty, children }: SearchListProps) {
  return (
    <CommandPrimitive.List className="max-h-[min(600px,calc(100vh-240px))] overflow-y-auto overflow-x-hidden">
      {header}
      {empty ? <CommandPrimitive.Empty className="px-4 py-6 text-muted-foreground">{empty}</CommandPrimitive.Empty> : null}
      <div className={cn("flex", header ? "min-h-[300px]" : "min-h-[470px]")}>
        <div className="min-w-0 flex-1 pb-2">{children}</div>
        {preview ? (
          <aside className="hidden w-[300px] shrink-0 self-stretch border-l border-border bg-card md:block">
            <div className="sticky top-0 flex h-full min-h-[260px] flex-col p-4">{preview}</div>
          </aside>
        ) : null}
      </div>
    </CommandPrimitive.List>
  )
}

/** A card: one place to jump back to. */
export interface SearchCard {
  value: string
  title: string
  icon?: React.ElementType
  /** A CSS colour for the icon: a type's data hue. */
  color?: string
  /** What it is and where: `Board · airways`. */
  detail?: string
  /** When: `4 min ago`. */
  meta?: string
  /** Its key: `1`. */
  shortcut?: string
}

export interface SearchCardsProps {
  heading?: React.ReactNode
  /** On the heading's right: `1–4`. */
  aside?: React.ReactNode
  items: SearchCard[]
  onSelect: (value: string) => void
}

/** A row of cards, four across (two on a narrow screen), moved through like rows. */
export function SearchCards({ heading = "Jump back in", aside, items, onSelect }: SearchCardsProps) {
  if (!items.length) return null
  return (
    <CommandPrimitive.Group
      heading={<GroupHeading aside={aside}>{heading}</GroupHeading>}
      className="border-b border-border px-4 pb-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:pt-2.5 [&_[cmdk-group-items]]:grid [&_[cmdk-group-items]]:grid-cols-2 [&_[cmdk-group-items]]:gap-2 sm:[&_[cmdk-group-items]]:grid-cols-4"
    >
      {items.map((card) => {
        const Icon = card.icon
        return (
          <CommandPrimitive.Item
            key={card.value}
            value={card.value}
            data-slot="search-card"
            onSelect={() => onSelect(card.value)}
            className="flex min-w-0 cursor-default flex-col items-stretch gap-1.5 border border-border bg-card p-2.5 outline-none data-[selected=true]:border-primary data-[selected=true]:bg-accent"
          >
            <span className="flex items-center justify-between">
              <Tile icon={Icon} color={card.color} />
              {card.shortcut ? <Kbd className="font-mono text-xs">{card.shortcut}</Kbd> : null}
            </span>
            <span className="truncate font-semibold">{card.title}</span>
            {card.detail ? <span className="truncate text-sm text-muted-foreground">{card.detail}</span> : null}
            {card.meta ? <span className="truncate text-sm text-muted-foreground">{card.meta}</span> : null}
          </CommandPrimitive.Item>
        )
      })}
    </CommandPrimitive.Group>
  )
}

/** One suggestion: a thing to do next, drawn as a chip. */
export interface SearchSuggestion {
  value: string
  title: string
  icon?: React.ElementType
  /** A CSS colour for the icon. */
  color?: string
  disabled?: boolean
}

export interface SearchSuggestedProps {
  heading: React.ReactNode
  items: SearchSuggestion[]
  onSelect: (value: string) => void
}

/** Suggested actions as one wrapping row of chips, moved through like rows. */
export function SearchSuggested({ heading, items, onSelect }: SearchSuggestedProps) {
  if (!items.length) return null
  return (
    <CommandPrimitive.Group
      heading={<GroupHeading>{heading}</GroupHeading>}
      data-slot="search-suggested"
      className="[&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:pt-2.5 [&_[cmdk-group-items]]:flex [&_[cmdk-group-items]]:flex-wrap [&_[cmdk-group-items]]:gap-1.5 [&_[cmdk-group-items]]:px-4 [&_[cmdk-group-items]]:pb-1"
    >
      {items.map(({ value, title, icon: Icon, color, disabled }) => (
        <CommandPrimitive.Item
          key={value}
          value={value}
          disabled={disabled}
          onSelect={() => onSelect(value)}
          className="inline-flex h-6 cursor-default items-center gap-1 rounded-control text-sm outline-none data-[disabled=true]:opacity-50 data-[selected=true]:bg-accent [&_svg]:size-3"
        >
          {Icon ? <Icon aria-hidden="true" style={color ? { color } : undefined} /> : null}
          {title}
        </CommandPrimitive.Item>
      ))}
    </CommandPrimitive.Group>
  )
}

function GroupHeading({ aside, children }: { aside?: React.ReactNode; children: React.ReactNode }) {
  return (
    <span className="flex items-center justify-between text-xs text-muted-foreground">
      <span>{children}</span>
      {aside ? <span>{aside}</span> : null}
    </span>
  )
}

function Tile({ icon: Icon, color, large }: { icon?: React.ElementType; color?: string; large?: boolean }) {
  return (
    <span
      aria-hidden="true"
      style={color ? { color } : undefined}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-control border border-border bg-card text-muted-foreground",
        large ? "size-8 [&_svg]:size-4" : "size-6 [&_svg]:size-3.5"
      )}
    >
      {Icon ? <Icon /> : null}
    </span>
  )
}

export interface SearchGroupProps {
  heading: React.ReactNode
  /** On the heading's right. */
  aside?: React.ReactNode
  children: React.ReactNode
}

export function SearchGroup({ heading, aside, children }: SearchGroupProps) {
  return (
    <CommandPrimitive.Group
      heading={<GroupHeading aside={aside}>{heading}</GroupHeading>}
      className="[&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-2.5"
    >
      {children}
    </CommandPrimitive.Group>
  )
}

/** ``title`` with each run of ``match`` bold, ignoring case; the rest muted. */
function Highlight({ title, match }: { title: string; match?: string }) {
  if (!match) return <span className="truncate">{title}</span>
  const lower = title.toLowerCase()
  const needle = match.toLowerCase()
  const parts: React.ReactNode[] = []
  let at = 0
  for (let i = lower.indexOf(needle); i !== -1 && needle; i = lower.indexOf(needle, at)) {
    if (i > at) parts.push(title.slice(at, i))
    parts.push(
      <b key={i} className="font-semibold text-foreground">
        {title.slice(i, i + needle.length)}
      </b>
    )
    at = i + needle.length
  }
  parts.push(title.slice(at))
  return <span className="truncate text-muted-foreground">{parts}</span>
}

export interface SearchItemProps {
  value: string
  title: string
  icon?: React.ElementType
  /** A CSS colour for the icon: a type's data hue. */
  color?: string
  /** The typed text, drawn bold wherever it is in ``title``. */
  match?: string
  /** What it is and where: `Node type · airways › Air travel`. */
  detail?: string
  /** At the end: `4m`, a count. */
  meta?: React.ReactNode
  /** A key hint at the end: `⌘J`. */
  shortcut?: string
  /** The Top hit: taller, a larger icon. */
  top?: boolean
  disabled?: boolean
  onSelect: (value: string) => void
}

export function SearchItem({
  value,
  title,
  icon,
  color,
  match,
  detail,
  meta,
  shortcut,
  top,
  disabled,
  onSelect,
}: SearchItemProps) {
  return (
    <CommandPrimitive.Item
      value={value}
      disabled={disabled}
      onSelect={() => onSelect(value)}
      className={cn(
        "flex cursor-default items-center gap-2.5 px-4 outline-none data-[disabled=true]:opacity-50 data-[selected=true]:bg-accent",
        top ? "h-12" : "h-[34px]"
      )}
    >
      <Tile icon={icon} color={color} large={top} />
      <span className="flex max-w-[60%] shrink-0">
        <Highlight title={title} match={match} />
      </span>
      <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground">{detail}</span>
      {meta ? <span className="shrink-0 text-sm text-muted-foreground">{meta}</span> : null}
      {shortcut ? <Kbd className="font-mono text-xs">{shortcut}</Kbd> : null}
    </CommandPrimitive.Item>
  )
}

export interface SearchPreviewProps {
  title: React.ReactNode
  icon?: React.ElementType
  color?: string
  /** Under the title: what it is and where. */
  detail?: React.ReactNode
  /** The facts: a `PropertyList`, badges. */
  children?: React.ReactNode
  /** At the foot: Open, New tab. */
  actions?: React.ReactNode
}

/** The highlighted item, beside the list. */
export function SearchPreview({ title, icon: Icon, color, detail, children, actions }: SearchPreviewProps) {
  return (
    <div className="flex flex-1 flex-col gap-3.5">
      <div className="flex flex-col gap-1">
        <span className="flex items-center gap-2 text-base font-semibold [&_svg]:size-4" style={color ? { color } : undefined}>
          {Icon ? <Icon aria-hidden="true" /> : null}
          <span className="text-foreground">{title}</span>
        </span>
        {detail ? <span className="text-sm text-muted-foreground">{detail}</span> : null}
      </div>
      {children}
      {actions ? <div className="mt-auto flex flex-wrap gap-1.5 pt-3.5">{actions}</div> : null}
    </div>
  )
}

/** One key hint: the keys, then what they do. */
export interface SearchHint {
  keys: string[]
  label: string
  /** Keys drawn after the label: `from the first row: the filter row, then ← →`. */
  then?: string[]
}

export interface SearchFooterProps {
  hints: SearchHint[]
  /** At the right: `14 results`. */
  aside?: React.ReactNode
}

export function SearchFooter({ hints, aside }: SearchFooterProps) {
  return (
    <div className="flex min-h-8 flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border bg-chrome px-4 py-1 text-xs text-muted-foreground">
      {hints.map((hint) => (
        <span key={hint.label} className="inline-flex items-center gap-1.5">
          {hint.keys.map((k) => (k === "…" ? <span key={k}>…</span> : <Kbd key={k} className="font-mono text-xs">{k}</Kbd>))}
          {hint.label}
          {hint.then?.map((k) => (
            <Kbd key={k} className="font-mono text-xs">
              {k}
            </Kbd>
          ))}
        </span>
      ))}
      {aside ? <span className="ml-auto">{aside}</span> : null}
    </div>
  )
}
