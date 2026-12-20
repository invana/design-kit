import * as React from "react"

import { cn } from "../../lib/utils"

/**
 * `sm` (16px) sits before a label in a chip or a header; `md` (20px) before a
 * heading or a row title.
 */
type ProgressRingSize = "sm" | "md"

interface ProgressRingProps
  extends Omit<React.SVGAttributes<SVGSVGElement>, "children" | "viewBox"> {
  /** How far along, 0–100 like `Progress`. Clamped to that range. */
  value: number
  /** `sm` is 16px (default), `md` is 20px. */
  size?: ProgressRingSize
}

/** The ring is drawn in a 16-unit box; the SVG scales it to the size class. */
const RADIUS = 6
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

/**
 * A small circular progress indicator, drawn before a label ("Setup 2/4").
 * The track is `border`, the arc is `primary`, and the arc starts at 12 o'clock
 * and runs clockwise with a round cap.
 *
 * It is a `progressbar` (with `aria-valuenow`, `aria-valuemin`, `aria-valuemax`);
 * pass `aria-label` to name it, or `aria-hidden` when the label beside it already
 * says the same thing.
 */
const ProgressRing = React.forwardRef<SVGSVGElement, ProgressRingProps>(
  ({ value, size = "sm", className, ...props }, ref) => {
    const clamped = Math.min(100, Math.max(0, Number.isFinite(value) ? value : 0))
    return (
      <svg
        ref={ref}
        viewBox="0 0 16 16"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        className={cn(
          "shrink-0 -rotate-90",
          size === "sm" ? "size-4" : "size-5",
          className
        )}
        {...props}
      >
        <circle
          cx="8"
          cy="8"
          r={RADIUS}
          fill="none"
          strokeWidth="2"
          className="stroke-border"
        />
        <circle
          cx="8"
          cy="8"
          r={RADIUS}
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - clamped / 100)}
          className="stroke-primary transition-[stroke-dashoffset]"
        />
      </svg>
    )
  }
)
ProgressRing.displayName = "ProgressRing"

export { ProgressRing }
export type { ProgressRingProps, ProgressRingSize }
