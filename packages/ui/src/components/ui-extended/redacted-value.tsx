import * as React from "react"

import { cn } from "../../lib/utils"
import type { FieldLevel } from "./access-level"

export interface RedactedValueProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  /** The level it was sent at. */
  level: FieldLevel
  /** The field's name: `phone`. Shown for Metadata only, where the name is all that goes. */
  field: string
  /** The field's kind: `string`, `date`. Shown for Metadata only. */
  type?: string
  /** The value as stored. Shown only for Readable. */
  value?: React.ReactNode
  /** The stand-in sent for a Masked value: `PERSON_1`. */
  token?: string
  /** What Hidden reads as; `not sent, not even its name` by default. */
  hiddenText?: React.ReactNode
}

/**
 * A value exactly as an LLM or a tool received it, at its level:
 *
 * - **Readable** — the value as stored.
 * - **Masked** — the stand-in sent in its place (`PERSON_1`).
 * - **Metadata only** — the field's name and kind (`phone: string`), never a value.
 * - **Hidden** and **Sealed** — nothing at all, not even its name.
 *
 * Monospace for what was sent, so it reads as the wire, not as prose; Hidden is
 * muted prose because nothing went. The level's badge sits beside it, as an
 * {@link AccessLevelBadge}, where the caller lays it out.
 */
export const RedactedValue = React.forwardRef<HTMLSpanElement, RedactedValueProps>(
  ({ level, field, type, value, token, hiddenText = "not sent, not even its name", className, ...props }, ref) => {
    if (level === "hidden" || level === "sealed") {
      return (
        <span ref={ref} className={cn("text-muted-foreground italic", className)} {...props}>
          {hiddenText}
        </span>
      )
    }
    const sent =
      level === "readable" ? (
        value
      ) : level === "masked" ? (
        <span className="text-info">{token}</span>
      ) : (
        <span className="text-muted-foreground">{type ? `${field}: ${type}` : field}</span>
      )
    return (
      <span
        ref={ref}
        className={cn("inline-block max-w-full truncate rounded bg-muted px-1 font-mono text-sm", className)}
        {...props}
      >
        {sent}
      </span>
    )
  },
)
RedactedValue.displayName = "RedactedValue"
