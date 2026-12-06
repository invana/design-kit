import * as React from "react"
import { ShieldQuestion } from "lucide-react"

import { cn } from "../../lib/utils"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"

/** Where a request stands: waiting on the person, or settled one of three ways. */
export type ApprovalState = "pending" | "approved" | "denied" | "expired"

export interface ApprovalArgument {
  /** The argument's name, as the tool takes it — `channel`. */
  name: string
  /** Its value as the person reads it: a stand-in swapped back for them. */
  value: React.ReactNode
}

export interface ApprovalCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** The tool, with its server when it has one — `slack › post_message`. */
  tool: React.ReactNode
  /** What the tool does to things — `Create`, `Read`. */
  verb?: React.ReactNode
  /** The tool says it cannot be undone. */
  destructive?: boolean
  /** Why it waits — `Ask in Case analysts: Explore wants to call it with`. */
  reason?: React.ReactNode
  /** The arguments exactly as they will run. */
  args: ApprovalArgument[]
  state?: ApprovalState
  /** Under the buttons while it waits — `Expires in 23 h. Slack gets PERSON_1…`. */
  note?: React.ReactNode
  /** Once settled, what happened — `Approved once by you · 09:03 · sent to Slack`. */
  outcome?: React.ReactNode
  /** A decision is on its way: the buttons wait. */
  busy?: boolean
  onApproveOnce?: () => void
  /** Left out, the card offers no **Approve for this conversation**. */
  onApproveSession?: () => void
  onDeny?: () => void
}

const STATE: Record<ApprovalState, { label: string; frame: string; ink: string }> = {
  pending: { label: "Waiting for you", frame: "border-warning/60 bg-warning/5", ink: "text-warning" },
  approved: { label: "Approved", frame: "border-success/50 bg-success/5", ink: "text-success" },
  denied: { label: "Denied", frame: "border-destructive/40 bg-destructive/5", ink: "text-destructive" },
  expired: { label: "Expired", frame: "border-border bg-muted/40", ink: "text-muted-foreground" },
}

/**
 * A tool call that waits for the person: its job sets the tool to **Ask**.
 *
 * The card shows the call exactly as it will run — the tool, its verb, and
 * every argument with stand-ins swapped back for the reader — because the
 * decision is made on what will be sent, never on the LLM's description of it.
 * Approving runs those arguments as saved; nothing is asked of the LLM again.
 *
 * **Approve once** is the primary action; **Approve for this conversation**
 * lets the tool run again in it without asking; **Deny** tells the LLM no.
 * There is no "always": that is the job's mode, changed where the policy is.
 * Settled, the buttons give way to what happened.
 */
export const ApprovalCard = React.forwardRef<HTMLDivElement, ApprovalCardProps>(
  (
    {
      tool,
      verb,
      destructive,
      reason,
      args,
      state = "pending",
      note,
      outcome,
      busy,
      onApproveOnce,
      onApproveSession,
      onDeny,
      className,
      ...props
    },
    ref,
  ) => {
    const s = STATE[state]
    const pending = state === "pending"
    return (
      <section
        ref={ref}
        aria-label={typeof tool === "string" ? `Approval: ${tool}` : "Approval"}
        className={cn("flex flex-col gap-2.5 border p-3", s.frame, className)}
        {...props}
      >
        <span className="flex min-w-0 items-center gap-2">
          <ShieldQuestion className={cn("size-3.5 shrink-0", s.ink)} aria-hidden />
          <span className="min-w-0 flex-1 truncate font-mono font-semibold">{tool}</span>
          {destructive ? (
            <Badge variant="soft" tone="destructive" size="xs">
              cannot be undone
            </Badge>
          ) : null}
          {verb != null ? (
            <Badge variant="outline" size="xs">
              {verb}
            </Badge>
          ) : null}
        </span>
        {reason != null ? <span className="text-sm text-muted-foreground">{reason}</span> : null}
        <dl className="grid grid-cols-[minmax(56px,auto)_minmax(0,1fr)] gap-x-3 gap-y-1.5">
          {args.map((a) => (
            <React.Fragment key={a.name}>
              <dt className="text-sm text-muted-foreground">{a.name}</dt>
              <dd className="m-0 break-words font-mono text-xs leading-[18px]">{a.value}</dd>
            </React.Fragment>
          ))}
        </dl>
        {pending ? (
          <>
            <span aria-busy={busy || undefined} className="flex flex-wrap gap-1.5">
              <Button size="xs" disabled={busy} onClick={onApproveOnce}>
                Approve once
              </Button>
              {onApproveSession ? (
                <Button size="xs" variant="outline" disabled={busy} onClick={onApproveSession}>
                  Approve for this conversation
                </Button>
              ) : null}
              <Button size="xs" variant="ghost" disabled={busy} onClick={onDeny}>
                Deny
              </Button>
            </span>
            {note != null ? <span className="text-sm text-muted-foreground">{note}</span> : null}
          </>
        ) : outcome != null ? (
          <span className={cn("text-sm", s.ink)}>{outcome}</span>
        ) : null}
        <span className={cn("text-xs font-semibold uppercase tracking-[0.06em]", s.ink)}>{s.label}</span>
      </section>
    )
  },
)
ApprovalCard.displayName = "ApprovalCard"
