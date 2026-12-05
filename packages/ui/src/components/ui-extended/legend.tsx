import * as React from "react"

import { cn } from "../../lib/utils"

export type LegendSwatchKind =
  | "dot"
  /** A filled 10px square — a column or a bar. */
  | "box"
  /** A dashed square outline — a plan or a target a column stands inside. */
  | "outline"
  | "line"
  | "dashed"
  | "arrow"
  | "ring"
  /** The rail down a row — how a trace says which layer a step spent. */
  | "stripe"
  /** A box around what it holds — a bounded repetition, drawn by containment. */
  | "bracket"
  /** A line the drawing is crossed by, with the mark that names it — a gate. */
  | "rule"

export interface LegendItemProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "color"> {
  /**
   * What the mark looks like on the canvas. A legend that draws a dot for
   * something rendered as a dashed line is worse than no legend.
   */
  kind?: LegendSwatchKind
  /**
   * The mark's colour — a CSS colour or, preferably, a data-palette token:
   * `var(--color-data-aqua)`. Defaults to the current text colour.
   */
  color?: string
  label: React.ReactNode
  /** Trailing count — `1,912`, `52,100`. */
  count?: React.ReactNode
  /**
   * Make the row a toggle for what it stands for — click it to hide that type
   * on the canvas, again to show it. The row becomes a button with a hover
   * state and `aria-pressed`.
   */
  onToggle?: () => void
  /** With {@link onToggle}: whether what the row stands for is shown. Default `true`. */
  pressed?: boolean
  /**
   * Draw the row muted — dimmed swatch, struck-through label — for something
   * the canvas isn't showing. Defaults to `pressed === false` on a toggle.
   */
  muted?: boolean
}

export interface LegendProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `row` wraps inline under a canvas; `column` stacks in a panel. */
  orientation?: "row" | "column"
  children?: React.ReactNode
}

function Swatch({ kind = "dot", color }: { kind?: LegendSwatchKind; color?: string }) {
  const style = { color } as React.CSSProperties
  if (kind === "dot")
    return (
      <span
        aria-hidden
        style={style}
        className="size-2 shrink-0 rounded-full bg-current"
      />
    )
  if (kind === "box")
    return <span aria-hidden style={style} className="size-2.5 shrink-0 rounded-[2px] bg-current" />
  if (kind === "outline")
    return (
      <span
        aria-hidden
        style={style}
        className="h-2 w-2.5 shrink-0 rounded-[1px] border-[1.5px] border-dashed border-current"
      />
    )
  if (kind === "ring")
    return (
      <span
        aria-hidden
        style={style}
        className="size-2 shrink-0 rounded-full border-[1.5px] border-current"
      />
    )
  if (kind === "line")
    return <span aria-hidden style={style} className="h-0.5 w-4 shrink-0 bg-current" />
  if (kind === "stripe")
    return <span aria-hidden style={style} className="h-3 w-[3px] shrink-0 bg-current" />
  if (kind === "bracket")
    return (
      <span
        aria-hidden
        style={style}
        className="h-3 w-3.5 shrink-0 border-l-2 border-current bg-current/10"
      />
    )
  if (kind === "rule")
    // A gate is a rule *across* the drawing with its chip hung off it, so the
    // swatch carries both: a plain line would be indistinguishable from `line`,
    // which is the spine — the one thing a gate is not.
    return (
      <span
        aria-hidden
        style={style}
        className="relative h-3 w-4 shrink-0 before:absolute before:inset-x-0 before:top-1.5 before:border-t-2 before:border-current after:absolute after:left-0.5 after:top-[3px] after:size-1.5 after:bg-current"
      />
    )
  if (kind === "dashed")
    return (
      <span
        aria-hidden
        style={style}
        className="h-0 w-4 shrink-0 border-t-[1.5px] border-dashed border-current"
      />
    )
  // arrow — a line that says which way the relationship points.
  //
  // Drawn as one SVG rather than a div plus a border-triangle. The border trick
  // needs a zero-size box, which a flex parent stretches, and its colour fights
  // the global `* { border-color }` rule — two ways to render a grey square
  // instead of an arrowhead. `currentColor` keeps it themeable either way.
  return (
    <svg
      aria-hidden
      style={style}
      className="w-4 shrink-0 overflow-visible"
      viewBox="0 0 16 6"
      height="6"
      fill="none"
    >
      <path d="M0 3h11" stroke="currentColor" strokeWidth="2" />
      <path d="M10 0l6 3-6 3z" fill="currentColor" />
    </svg>
  )
}

/**
 * What the colours on a canvas mean.
 *
 * Every canvas in the system carries one: node types, edge kinds, run outcomes,
 * schedule firings, plan dependencies. It is the other half of the rule that
 * colour never carries meaning alone — the palette says which hue, the legend
 * says what the hue is.
 *
 * `kind` exists because these canvases draw more than dots. A dependency that
 * renders as a dashed arrow needs a dashed arrow in the legend, or the legend
 * is describing a different picture.
 */
export const Legend = React.forwardRef<HTMLDivElement, LegendProps>(
  ({ orientation = "row", className, children, ...props }, ref) => (
    <div
      ref={ref}
      role="list"
      className={cn(
        "flex gap-x-3 gap-y-1 text-sm",
        orientation === "row" ? "flex-wrap items-center" : "flex-col",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  ),
)
Legend.displayName = "Legend"

/**
 * One entry: the swatch, what it means, and how many. Pass `onToggle` and the
 * entry becomes the switch for its type — the legend is where a reader already
 * looks to find a type, so it is where they hide one.
 */
export const LegendItem = React.forwardRef<HTMLDivElement, LegendItemProps>(
  ({ kind, color, label, count, onToggle, pressed = true, muted, className, ...props }, ref) => {
    const dim = muted ?? (onToggle !== undefined && !pressed)
    const content = (
      <>
        <span className={cn("flex shrink-0", dim && "opacity-40")}>
          <Swatch kind={kind} color={color} />
        </span>
        <span className={cn("truncate", dim && "text-muted-foreground line-through")}>{label}</span>
        {count != null ? (
          <span className="shrink-0 text-muted-foreground">{count}</span>
        ) : null}
      </>
    )
    return (
      <div
        ref={ref}
        role="listitem"
        className={cn("flex min-w-0 items-center gap-1.5", className)}
        {...props}
      >
        {onToggle ? (
          <button
            type="button"
            aria-pressed={pressed}
            onClick={onToggle}
            className="-mx-1 flex min-w-0 flex-1 cursor-pointer items-center gap-1.5 rounded-sm px-1 text-left hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            {content}
          </button>
        ) : (
          content
        )}
      </div>
    )
  },
)
LegendItem.displayName = "LegendItem"
