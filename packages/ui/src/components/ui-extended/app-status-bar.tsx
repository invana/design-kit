import * as React from "react"

import { cn } from "../../lib/utils"
import { StatusDot } from "../ui/status-dot"

type DotTone = "success" | "warning" | "error" | "running" | "muted"

const DOT_FOR_TONE: Record<string, DotTone> = {
  active: "success",
  running: "running",
  draft: "muted",
  review: "warning",
  error: "error",
}

export interface AppStatusBarProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** The dot's tone for `state`: `active` (default, green), `running`, `draft`, `review`, `error`. */
  tone?: "active" | "running" | "draft" | "review" | "error" | null
  /**
   * Left: what the session is — `airways · Neo4j · healthy`. A status dot (set by
   * `tone`) then the text, which stays muted: the dot carries the state.
   */
  state?: React.ReactNode
  /** Middle: what the session holds — `4 models · 13 node · 27 edge types`. */
  children?: React.ReactNode
  /**
   * A coloured note after the middle — `valid`, `staged`, `invalid`: a dot and
   * text in the `flagTone` colour. Absent by default.
   */
  flag?: React.ReactNode
  /** Tone of `flag`. Defaults to `success`. */
  flagTone?: "success" | "warning" | "error"
  /** Loads running now, right-hand: a pulsing dot and "*N* running". Hidden at 0 or unset. */
  running?: number
  /** The theme name (or a theme menu) at the right, after a rule. */
  theme?: React.ReactNode
  /** Right-hand slot after the theme, behind a rule. The build version, usually. */
  end?: React.ReactNode
}

/**
 * The `sm` line at the bottom of the window — a control's height, on the
 * chrome surface.
 *
 * Left to right: the session (dot + text), what it holds, an optional coloured
 * flag, then — pushed right — loads running, the theme, and the build.
 *
 * It describes the **session**, not the screen: what is loaded, what state it
 * is in, which build is running. That is why it barely changes as you navigate
 * — a status bar that flickered with every route would stop being somewhere the
 * eye can rest.
 */
export const AppStatusBar = React.forwardRef<HTMLDivElement, AppStatusBarProps>(
  (
    { state, tone, flag, flagTone = "success", running, theme, end, className, children, ...props },
    ref,
  ) => (
    <div
      ref={ref}
      className={cn(
        "flex h-control-sm shrink-0 items-center gap-4 whitespace-nowrap border-t border-border bg-chrome px-3 text-sm text-muted-foreground",
        className,
      )}
      {...props}
    >
      {state != null ? (
        <span className="inline-flex shrink-0 items-center gap-1.5">
          <StatusDot size="xs" tone={DOT_FOR_TONE[tone ?? "active"]} />
          {state}
        </span>
      ) : null}
      {children ? <span className="min-w-0 truncate">{children}</span> : null}
      {flag != null ? (
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5",
            flagTone === "warning" ? "text-warning" : flagTone === "error" ? "text-destructive" : "text-success",
          )}
        >
          <StatusDot size="xs" tone={flagTone} />
          {flag}
        </span>
      ) : null}
      <span className="flex-1" />
      {running ? (
        <span className="inline-flex shrink-0 items-center gap-1.5">
          <StatusDot size="xs" tone="running" />
          {running} running
        </span>
      ) : null}
      {theme != null ? <span className="shrink-0 border-l border-border pl-3">{theme}</span> : null}
      {end != null ? <span className="shrink-0 border-l border-border pl-3">{end}</span> : null}
    </div>
  ),
)
AppStatusBar.displayName = "AppStatusBar"
