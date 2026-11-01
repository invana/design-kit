import * as React from "react"
import { Lock } from "lucide-react"

import { cn } from "../../lib/utils"
import { Badge } from "../ui/badge"

/** Where an agent or a skill comes from. */
export type Origin = "core" | "install" | "graph" | "fork"

export interface OriginBadgeProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  origin: Origin
}

/**
 * Where an agent or a skill comes from: `core` ships with Invana and is in
 * every Graph · `install` was built in the Agent Builder for this deployment ·
 * `graph` belongs to one Graph · `fork` is a copy of another.
 *
 * Neutral, because an origin is not a status: no origin is better than another.
 * Only `core` adds a mark — a lock, because a core agent can be paused and never
 * removed. The lock is the one thing a reader cannot infer from the word, so it
 * carries an accessible name of its own (*core · cannot be removed*) rather than
 * hiding behind the text beside it.
 */
export const OriginBadge = React.forwardRef<HTMLSpanElement, OriginBadgeProps>(
  ({ origin, className, ...props }, ref) => (
    <span ref={ref} className={cn("inline-flex shrink-0 items-center gap-1", className)} {...props}>
      <Badge variant="outline" tone="muted">
        {origin}
      </Badge>
      {origin === "core" ? (
        <Lock role="img" aria-label="core · cannot be removed" className="size-3.5 text-muted-foreground" />
      ) : null}
    </span>
  ),
)
OriginBadge.displayName = "OriginBadge"
