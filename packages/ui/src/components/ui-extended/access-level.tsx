import { Lock, type LucideIcon } from "lucide-react"
import * as React from "react"

import { cn } from "../../lib/utils"
import { Badge } from "../ui/badge"

/** How much of one field a reader gets, least first. */
export type FieldLevel = "sealed" | "hidden" | "metadata_only" | "masked" | "readable"

/** How much of one file path a reader gets, least first. */
export type FileAccess = "none" | "read" | "read_write"

export type AccessLevel = FieldLevel | FileAccess

/** Which ladder a level is a rung of: a model's fields, or a file store's paths. */
export type AccessLadder = "fields" | "files"

export type AccessTone = "foreground" | "destructive" | "muted" | "info" | "warning"

export interface AccessRung {
  level: AccessLevel
  label: string
  tone: AccessTone
  /** Drawn before the name, where a rung needs more than its colour: Sealed's lock. */
  icon?: LucideIcon
}

/**
 * The two ladders, least first, each rung with its name and colour. The colour
 * says how much leaves: foreground with a lock for nothing that a read may even
 * use, destructive for nothing, muted for names only, info for stand-ins or
 * reading, warning for real values or writing.
 */
export const ACCESS_LADDERS: Record<AccessLadder, AccessRung[]> = {
  fields: [
    { level: "sealed", label: "Sealed", tone: "foreground", icon: Lock },
    { level: "hidden", label: "Hidden", tone: "destructive" },
    { level: "metadata_only", label: "Metadata only", tone: "muted" },
    { level: "masked", label: "Masked", tone: "info" },
    { level: "readable", label: "Readable", tone: "warning" },
  ],
  files: [
    { level: "none", label: "None", tone: "destructive" },
    { level: "read", label: "Read", tone: "info" },
    { level: "read_write", label: "Read and write", tone: "warning" },
  ],
}

const RUNGS: Record<AccessLevel, AccessRung> = Object.fromEntries(
  [...ACCESS_LADDERS.fields, ...ACCESS_LADDERS.files].map((rung) => [rung.level, rung]),
) as Record<AccessLevel, AccessRung>

/** The rung of `level`: its name and colour. */
export const accessRung = (level: AccessLevel): AccessRung => RUNGS[level]

export interface AccessLevelBadgeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  level: AccessLevel
  /** `xs` (22px) in a row, the default; `sm` (26px) beside a filter. */
  size?: "xs" | "sm"
  /** Overrides the rung's name, as in `Read · cap`. */
  label?: React.ReactNode
}

/**
 * One rung of an access ladder: what a reader gets of a field (Sealed · Hidden ·
 * Metadata only · Masked · Readable) or of a path (None · Read · Read and
 * write).
 *
 * The colour is fixed per rung, never chosen by the caller: a reader learns
 * once that warning means real values leave, and every policy, check and event
 * says it the same way. It is a `Badge` with the rung's tone; to pick a rung,
 * use {@link AccessLevelPicker}.
 */
export function AccessLevelBadge({ level, size = "xs", label, className, ...props }: AccessLevelBadgeProps) {
  const rung = accessRung(level)
  const Icon = rung.icon
  return (
    <Badge
      variant="soft"
      tone={rung.tone}
      size={size}
      className={cn("gap-1 whitespace-nowrap font-normal", className)}
      {...props}
    >
      {Icon ? <Icon className="size-3" aria-hidden /> : null}
      {label ?? rung.label}
    </Badge>
  )
}
