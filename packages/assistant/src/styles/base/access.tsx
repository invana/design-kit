import { cn, PolicyChip, WorldChip, type PolicyDefinitionData, type WorldDefinitionData } from "@invana/ui"

export interface SessionAccessProps {
  /** The World it reads in: the read's **scope**. Drawn after `Reads in`. */
  world?: WorldDefinitionData
  /** The policy it works under: what may **leave**, and to whom. Drawn after `under`. */
  policy?: PolicyDefinitionData
  /** Steps the policy blocked in this conversation, counted on its chip. */
  blocked?: number
  /** A chip's definition link, by its action id. The popover closes as it fires. */
  onAction?: (id: string) => void
  className?: string
}

/**
 * Where the assistant reads, as one line under the session's header:
 * **Reads in** 🧭 World **under** 🛡 Policy. The World is scope (what a read is
 * about), the policy disclosure (what may leave, and to whom) — two chips, never
 * merged, each opening its own read-only definition. Draws only what it is
 * given: a World alone is a whole line, and with neither it draws nothing.
 *
 * Plain props, so it stands outside a session too; `ChatSession` draws it from
 * `spec.access` and turns a link into `{ type: "action", turn: "session", action }`.
 */
export function SessionAccess({ world, policy, blocked, onAction, className }: SessionAccessProps) {
  if (!world && !policy) return null
  return (
    <p className={cn("flex min-w-0 flex-wrap items-center gap-x-1 gap-y-0.5 text-sm text-muted-foreground", className)}>
      {world ? (
        // Each label stays with its chip: a narrow panel breaks the line between the two pairs.
        <span className="inline-flex items-center gap-1 whitespace-nowrap">
          Reads in
          <WorldChip world={world} variant="inline" align="end" onAction={onAction} />
        </span>
      ) : null}
      {policy ? (
        <span className="inline-flex items-center gap-1 whitespace-nowrap">
          {world ? "under" : "Under"}
          <PolicyChip policy={policy} blocked={blocked} variant="inline" align="end" onAction={onAction} />
        </span>
      ) : null}
    </p>
  )
}
