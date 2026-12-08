import { Alert, AlertDescription, AlertTitle } from "@invana/ui"

import type { AlertTone, BlockProps } from "../types"

import { ActionRow } from "../parts/actions"

const TONE: Record<AlertTone, "destructive" | "warning" | "info"> = {
  error: "destructive",
  warning: "warning",
  info: "info",
}

/** The tone's mark: a lock for an error (something is kept from you), a flag for a warning, an i for info. */
function Mark({ tone }: { tone: AlertTone }) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      {tone === "error" ? (
        <>
          <rect x="3" y="7" width="10" height="7" rx="1.5" />
          <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
        </>
      ) : tone === "warning" ? (
        <path d="M4 14V2.5M4 3h7.5l-1.5 3 1.5 3H4" />
      ) : (
        <>
          <circle cx="8" cy="8" r="6" />
          <path d="M8 7.5V11M8 5v.01" />
        </>
      )}
    </svg>
  )
}

/**
 * A problem the person can fix, said where they work: who cannot do what (the
 * title), what blocks it (the cause), the fix first among the actions, and the
 * engine's code small, for support. An `error` is loud — the fix is the primary
 * action; a `warning` says it happened only partly; `info` that something waits
 * on the person. Each action is sent as an `action` event with its id.
 */
export function AlertBlock({ spec, onAction }: BlockProps<"alert">) {
  const tone = spec.tone ?? "error"
  const actions = spec.actions?.map((a, i) => ({
    ...a,
    variant: a.variant ?? (i === 0 && tone === "error" ? ("primary" as const) : ("secondary" as const)),
  }))
  return (
    <Alert tone={TONE[tone]}>
      <Mark tone={tone} />
      <AlertTitle className="leading-snug">{spec.title}</AlertTitle>
      <AlertDescription className="flex flex-col gap-2">
        {spec.cause ? <span className="text-sm">{spec.cause}</span> : null}
        {actions?.length ? <ActionRow actions={actions} onAction={(id) => onAction?.("action", id)} /> : null}
        {spec.code ? <span className="font-mono text-xs text-muted-foreground">{spec.code}</span> : null}
      </AlertDescription>
    </Alert>
  )
}
