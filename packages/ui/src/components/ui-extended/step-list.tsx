import * as React from "react"
import { Check } from "lucide-react"

import { cn } from "../../lib/utils"

export interface StepListStep {
  id: string
  /** `About`, `Database`, `Team`. */
  label: string
  /** One muted line under the label — what the step settled, or asks. */
  description?: string
  /** Done, the one the person is on, not reached yet, or failed and waiting to be fixed. */
  state: "done" | "current" | "todo" | "failed"
}

export interface StepListProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
  steps: StepListStep[]
  /** A done step was picked — go back to it. Without it no step is a link. */
  onPick?: (id: string) => void
  /**
   * `vertical` (the default) is a wizard's left column, with room for a line
   * per step. `horizontal` is the strip across the top of a short wizard in a
   * modal or page: the steps in one row joined by a rule, each label on one
   * line and no description.
   */
  orientation?: "vertical" | "horizontal"
}

const STATE_NAME = { done: "done", current: "current step", todo: "not started", failed: "failed" } as const

/**
 * A wizard's steps, top to bottom: a marker and a name for each, joined by a
 * rule. The marker carries the state — its number while not reached, a tick
 * once done, filled while current, `!` when the step failed. Only a done step
 * links back (`onPick`): a person returns to what they settled, never jumps
 * ahead of a step that has not run.
 *
 * Not {@link StageTrail}, which is where a piece of work stands in a header's
 * centre; this is the left column of a wizard, with room for a line per step.
 */
export const StepList = React.forwardRef<HTMLElement, StepListProps>(
  ({ steps, onPick, orientation = "vertical", className, ...props }, ref) => {
    const row = orientation === "horizontal"
    return (
    <nav ref={ref} aria-label="Steps" className={cn("flex", row ? "flex-row" : "flex-col", className)} {...props}>
      <ol className={cn("flex", row ? "w-full flex-row items-center gap-2" : "flex-col")}>
        {steps.map((step, i) => {
          const last = i === steps.length - 1
          const link = step.state === "done" && !!onPick
          const marker = (
            <span
              aria-hidden
              className={cn(
                "inline-flex size-control-xs shrink-0 items-center justify-center rounded-full border text-sm font-semibold",
                step.state === "todo" && "border-border text-muted-foreground",
                step.state === "current" && "border-primary bg-primary text-primary-foreground",
                step.state === "done" && "border-primary text-primary",
                step.state === "failed" && "border-destructive bg-destructive text-destructive-foreground",
              )}
            >
              {step.state === "done" ? <Check className="size-3.5" /> : step.state === "failed" ? "!" : i + 1}
            </span>
          )
          const text = (
            <span className={cn("flex min-w-0 flex-col gap-0.5", !row && "pb-4")}>
              <span
                className={cn(
                  "truncate group-hover:underline",
                  step.state === "current" ? "font-semibold text-foreground" : "text-muted-foreground",
                  step.state === "done" && "text-foreground",
                  step.state === "failed" && "text-destructive",
                )}
              >
                {step.label}
              </span>
              {step.description && !row ? <span className="text-sm text-muted-foreground">{step.description}</span> : null}
            </span>
          )
          return (
            <li
              key={step.id}
              aria-current={step.state === "current" ? "step" : undefined}
              className={cn("relative flex", row ? "min-w-0 items-center gap-2" : "gap-3", row && !last && "flex-1")}
            >
              {!last && !row ? (
                <span aria-hidden className="absolute bottom-0 left-[calc(var(--spacing-control-xs)/2)] top-control-xs w-px bg-border" />
              ) : null}
              {link ? (
                <button
                  type="button"
                  onClick={() => onPick?.(step.id)}
                  aria-label={`${step.label} · ${STATE_NAME[step.state]}`}
                  className={cn(
                    "group flex min-w-0 rounded-control text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                    row ? "items-center gap-2" : "gap-3",
                  )}
                >
                  {marker}
                  {text}
                </button>
              ) : (
                <>
                  {marker}
                  <span className="sr-only">{STATE_NAME[step.state]}: </span>
                  {text}
                </>
              )}
              {!last && row ? <span aria-hidden className="h-px min-w-4 flex-1 bg-border" /> : null}
            </li>
          )
        })}
      </ol>
    </nav>
    )
  },
)
StepList.displayName = "StepList"
