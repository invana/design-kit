import * as React from "react"
import { ChevronRight, TriangleAlert, Info } from "lucide-react"
import { cva } from "class-variance-authority"

import { cn } from "../../lib/utils"
import { Alert } from "../ui/alert"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"
import { PropertyList } from "./property-list"

/**
 * The base of the kit's definition cards and their chips — {@link WorldDefinition}
 * and {@link PolicyDefinition}, {@link WorldChip} and {@link PolicyChip}.
 *
 * Two jobs that share mechanics share a base, not a component: a World says what a
 * read is about, a policy what may leave, and the two sit side by side in front of
 * one reader. So they are drawn alike — the same header, bands, rows and link —
 * and say different things. Internal to the kit: not exported from the package.
 */

/** The link at a card's foot. A click dispatches `onAction(id)`. */
export interface DefinitionAction {
  id: string
  /** `Open this World in Model`, `Open in Access`, `Attach a cap in Access`. */
  label: string
}

/** A band before a card's rows: a state that stops reads (`warning`), or a fact the rows depend on (`info`). */
export interface DefinitionBand {
  tone: "warning" | "info"
  /** Bold, first. */
  title?: string
  message: string
}

/**
 * One condition, or a group of them. A group is drawn as `all of` / `any of`
 * over its children, each a step further in.
 */
export type ConditionTree =
  | { text: string }
  | { op: "all" | "any"; children: ConditionTree[] }

/** The conditions on one node or edge type. */
export interface TypeConditions {
  type: string
  /** None: the type is listed with its note alone (`airport · all records`). */
  condition?: ConditionTree
  /** Muted after the type: what the engine counted (`1,902 of 1,940`). */
  note?: string
}

export interface DefinitionCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "children" | "title"> {
  /** A 14px lucide icon: what kind of definition this is. */
  icon: React.ReactNode
  name: string
  /** After the name: `Built-in`, `Job`, `Detached`. */
  tags?: React.ReactNode
  description?: string
  /** The smallest line of the header: what it holds, when it changed. */
  meta?: string
  bands?: DefinitionBand[]
  /** `PropertyRow`s. A row the definition does not use is not passed. */
  children?: React.ReactNode
  action?: DefinitionAction
  onAction?: (id: string) => void
}

/** A muted ` · note` after a value. */
export function Note({ children }: { children?: React.ReactNode }) {
  return children ? <span className="text-muted-foreground"> · {children}</span> : null
}

/** A muted second line under a value. */
export function Under({ children }: { children?: React.ReactNode }) {
  return children ? <span className="block text-muted-foreground">{children}</span> : null
}

/** A link inside a card, in the primary colour. Text when nothing would answer it. */
export function InlineLink({ onClick, children }: { onClick?: () => void; children: React.ReactNode }) {
  return onClick ? (
    <button
      type="button"
      onClick={onClick}
      className="text-start text-sm text-primary hover:underline focus-visible:underline focus-visible:outline-none"
    >
      {children}
    </button>
  ) : (
    <span className="text-sm text-primary">{children}</span>
  )
}

/** A card's link at its foot, as a full-width row. */
function FootLink({ action, onAction }: { action: DefinitionAction; onAction?: (id: string) => void }) {
  return (
    <button
      type="button"
      onClick={onAction ? () => onAction(action.id) : undefined}
      className="flex items-center justify-between border-t border-border px-3.5 py-2 text-sm font-medium hover:bg-accent focus-visible:bg-accent focus-visible:outline-none"
    >
      {action.label}
      <ChevronRight aria-hidden className="size-3.5 text-muted-foreground" />
    </button>
  )
}

/**
 * A definition as a 380px card: icon, name and tags, a description and a meta
 * line; then its bands, a state first; then its rows; then a link to where it
 * is edited.
 */
export const DefinitionCard = React.forwardRef<HTMLElement, DefinitionCardProps>(
  ({ icon, name, tags, description, meta, bands, children, action, onAction, className, ...props }, ref) => {
    const rows = React.Children.toArray(children).some(Boolean)
    return (
      <section
        ref={ref}
        className={cn(
          "flex w-[380px] max-w-full flex-col overflow-hidden rounded-surface border border-border bg-popover text-start text-popover-foreground",
          className,
        )}
        {...props}
      >
        <header className="flex flex-col gap-1 border-b border-border px-3.5 pb-2.5 pt-3">
          <span className="flex flex-wrap items-center gap-1.5 font-semibold">
            <span className="flex shrink-0 items-center text-muted-foreground [&_svg]:size-3.5">{icon}</span>
            {name}
            {tags}
          </span>
          {description ? <span className="text-sm text-muted-foreground">{description}</span> : null}
          {meta ? <span className="text-xs text-muted-foreground">{meta}</span> : null}
        </header>
        {bands?.map((b, i) => {
          const Icon = b.tone === "warning" ? TriangleAlert : Info
          return (
            <Alert
              key={i}
              tone={b.tone}
              role={b.tone === "warning" ? "alert" : "note"}
              data-band={b.tone}
              className="rounded-none border-x-0 border-t-0 px-3.5 py-2 text-sm [&>svg]:left-3.5 [&>svg]:top-2.5 [&>svg~*]:pl-5"
            >
              <Icon aria-hidden className="size-3.5" />
              <div>
                {b.title ? <b className="font-semibold">{b.title}</b> : null} {b.message}
              </div>
            </Alert>
          )
        })}
        {rows ? (
          <PropertyList labelWidth={84} className="px-3.5 py-1.5 text-sm">
            {children}
          </PropertyList>
        ) : null}
        {action ? <FootLink action={action} onAction={onAction} /> : null}
      </section>
    )
  },
)
DefinitionCard.displayName = "DefinitionCard"

/** How many condition lines and types show before the rest is counted. */
const CONDITION_LINES = 4
const CONDITION_TYPES = 2

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`

/** A condition tree as lines, each with its depth. A group is a muted `all of` / `any of`. */
function linesOf(c: ConditionTree, depth = 0): { text: string; depth: number; group: boolean }[] {
  if ("text" in c) return [{ text: c.text, depth, group: false }]
  return [
    { text: c.op === "all" ? "all of" : "any of", depth, group: true },
    ...c.children.flatMap((child) => linesOf(child, depth + 1)),
  ]
}

/**
 * Conditions per type, as indented all / any trees: up to 4 lines for each of
 * 2 types, then `+ N more lines` and `+ N more types · … · open in Model`. Both
 * a World's Where and a policy's Which records are drawn by it.
 */
export function ConditionLines({
  types,
  onOpen,
  openLabel,
}: {
  types: TypeConditions[]
  /** Opens where the rest is read in full; the counted lines link to it. */
  onOpen?: () => void
  /** Where the rest is read: `open in Model`. */
  openLabel: string
}) {
  const shown = types.slice(0, CONDITION_TYPES)
  const rest = types.slice(CONDITION_TYPES)
  return (
    <span className="flex flex-col gap-1.5">
      {shown.map(({ type, condition, note }) => {
        const lines = condition ? linesOf(condition) : []
        const more = lines.length - CONDITION_LINES
        // A single condition reads as one line: `route where status ≠ retired`.
        if (lines.length === 1)
          return (
            <span key={type}>
              <b className="font-semibold">{type}</b> where {lines[0]!.text}
              <Note>{note}</Note>
            </span>
          )
        return (
          <span key={type} className="flex flex-col gap-0.5">
            <span>
              <b className="font-semibold">{type}</b>
              <Note>{note}</Note>
            </span>
            {lines.slice(0, CONDITION_LINES).map((l, i) => (
              <span
                key={i}
                className={cn(l.group && "text-muted-foreground")}
                style={{ paddingInlineStart: `${l.depth * 14}px` }}
              >
                {l.text}
              </span>
            ))}
            {more > 0 ? <InlineLink onClick={onOpen}>+ {plural(more, "more line", "more lines")}</InlineLink> : null}
          </span>
        )
      })}
      {rest.length ? (
        <InlineLink onClick={onOpen}>
          + {plural(rest.length, "more type", "more types")} · {rest.map((r) => r.type).join(", ")} · {openLabel}
        </InlineLink>
      ) : null}
    </span>
  )
}

const definitionChipVariants = cva(
  "inline-flex max-w-full shrink-0 items-center gap-1.5 whitespace-nowrap rounded-control text-sm font-medium \
  text-foreground cursor-pointer hover:bg-accent data-[state=open]:bg-accent \
  focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
  {
    variants: {
      /**
       * `board`: outlined, the height of a header's controls. `inline`:
       * borderless and 22px, inside a line of text ("Reads in …").
       */
      variant: {
        board: "h-control-sm border border-border bg-card px-2",
        inline: "h-control-xs px-1",
      },
      /** A state that stops reads tints the chip, so it is seen without a click. */
      tone: {
        none: "",
        warning: "border border-warning bg-warning/10",
        destructive: "border border-destructive bg-destructive/10",
      },
    },
    defaultVariants: { variant: "board", tone: "none" },
  },
)

export interface DefinitionChipProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onClick"> {
  icon: React.ReactNode
  name: string
  /** The chip's accessible name: what it names and what a click shows. */
  label: string
  /** Its tooltip: what a click shows. */
  hint: string
  variant?: "board" | "inline"
  tone?: "none" | "warning" | "destructive"
  /** After the name, before the count: a short state word (`Private`, `Cloud`). */
  tag?: React.ReactNode
  /** A count drawn as a small badge: steps it blocked. */
  count?: number
  /** Which edge of the chip the card lines up with. */
  align?: "start" | "end"
  /** The popover's accessible name. */
  cardLabel: string
  /** The card, given a `close` for its link to call. */
  children: (close: () => void) => React.ReactNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

/**
 * A definition named read-only — its icon and name, no chevron, for it switches
 * nothing. A click (or Enter, or a tap) opens its card below it; the chip stays
 * lit while it is open.
 */
export const DefinitionChip = React.forwardRef<HTMLButtonElement, DefinitionChipProps>(
  (
    {
      icon,
      name,
      label,
      hint,
      variant,
      tone,
      tag,
      count,
      align = "start",
      cardLabel,
      children,
      open,
      defaultOpen,
      onOpenChange,
      className,
      ...props
    },
    ref,
  ) => {
    const [inner, setInner] = React.useState(defaultOpen ?? false)
    const shown = open ?? inner
    const setOpen = (next: boolean) => {
      if (open === undefined) setInner(next)
      onOpenChange?.(next)
    }
    return (
      <Popover open={shown} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            ref={ref}
            type="button"
            aria-label={label}
            title={hint}
            className={cn(definitionChipVariants({ variant, tone }), className)}
            {...props}
          >
            <span className="flex shrink-0 items-center text-muted-foreground [&_svg]:size-3">{icon}</span>
            <span className="truncate">{name}</span>
            {tag ? <span className="shrink-0 text-xs font-normal text-muted-foreground">{tag}</span> : null}
            {count ? (
              <span className="flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full bg-warning px-1 text-xs font-semibold text-background">
                {count}
              </span>
            ) : null}
          </button>
        </PopoverTrigger>
        <PopoverContent
          align={align}
          side="bottom"
          sideOffset={6}
          aria-label={cardLabel}
          className="w-auto rounded-surface border-0 bg-transparent p-0"
        >
          {children(() => setOpen(false))}
        </PopoverContent>
      </Popover>
    )
  },
)
DefinitionChip.displayName = "DefinitionChip"
