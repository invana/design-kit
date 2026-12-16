import * as React from "react"
import { Shield } from "lucide-react"

import { DefinitionChip } from "./definition"
import { PolicyDefinition, type PolicyDefinitionData } from "./policy-definition"

export interface PolicyChipProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onClick"> {
  /** The policy it names. Its `name` is the chip's text. */
  policy: PolicyDefinitionData
  /** Steps it refused in this conversation, drawn as a count. */
  blocked?: number
  /** `inline`: borderless, in a line of text ("under …"), the default. `board`: outlined. */
  variant?: "board" | "inline"
  /** Which edge of the chip the definition lines up with. */
  align?: "start" | "end"
  /** The definition's link. The popover closes as it fires. */
  onAction?: (id: string) => void
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

/** A state that stops every step reads destructive; one that stops some, or a blocked step, warning. */
function toneOf(policy: PolicyDefinitionData, blocked: number): "none" | "warning" | "destructive" {
  const kind = policy.warning?.kind
  if (kind === "no-job" || kind === "detached") return "destructive"
  if (kind === "no-cap" || kind === "not-covered" || blocked > 0) return "warning"
  return "none"
}

/**
 * The policy the assistant works under, read-only: 🛡, its name, where it
 * sends (Private or Cloud) and how many steps it blocked — so a reader who
 * never clicks still sees whether anything leaves. A click (or Enter, or a
 * tap) opens its {@link PolicyDefinition}; a state that stops the assistant
 * tints the chip.
 */
export const PolicyChip = React.forwardRef<HTMLButtonElement, PolicyChipProps>(
  ({ policy, blocked = 0, variant = "inline", onAction, ...props }, ref) => {
    const where = policy.sendsTo?.where
    return (
      <DefinitionChip
        ref={ref}
        icon={<Shield aria-hidden />}
        name={policy.name}
        label={`Policy ${policy.name}${blocked > 0 ? `, ${blocked} blocked` : ""}: what the assistant may read, call and send`}
        hint="What this policy lets the assistant read, call and send"
        tag={where === "private" ? "Private" : where === "cloud" ? "Cloud" : undefined}
        count={blocked}
        tone={toneOf(policy, blocked)}
        variant={variant}
        cardLabel={`Policy ${policy.name}`}
        {...props}
      >
        {(close) => (
          <PolicyDefinition
            {...policy}
            onAction={
              onAction
                ? (id) => {
                    close()
                    onAction(id)
                  }
                : undefined
            }
          />
        )}
      </DefinitionChip>
    )
  },
)
PolicyChip.displayName = "PolicyChip"
