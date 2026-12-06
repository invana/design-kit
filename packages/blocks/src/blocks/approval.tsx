import { ApprovalCard, type ApprovalState } from "@invana/ui"

import type { AskState, BlockProps } from "../types"

/** Where the card stands, from the ask's state and the reply it holds. */
function cardState(state: AskState, value: unknown): ApprovalState {
  if (state === "pending") return "pending"
  if (state === "expired") return "expired"
  return value === "deny" ? "denied" : "approved"
}

/**
 * A tool call its job sets to **Ask**, waiting for the person, drawn by the
 * kit's `ApprovalCard`. The reply is `once` (**Approve once**), `session`
 * (**Approve for this conversation**) or `deny` (**Deny**). Answered or
 * expired, it says what happened. While a decision is on its way
 * (`busy`), the ask stays open and its buttons wait.
 */
export function ApprovalAsk({ spec, state = "pending", value, onAction }: BlockProps<"approval">) {
  return (
    <ApprovalCard
      tool={spec.tool}
      verb={spec.verb}
      destructive={spec.destructive}
      reason={spec.reason}
      args={spec.args}
      state={cardState(state, value)}
      note={spec.note}
      outcome={spec.outcome}
      busy={spec.busy}
      onApproveOnce={() => onAction?.("reply", "once")}
      onApproveSession={spec.session === false ? undefined : () => onAction?.("reply", "session")}
      onDeny={() => onAction?.("reply", "deny")}
    />
  )
}
