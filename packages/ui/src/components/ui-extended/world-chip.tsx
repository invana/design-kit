import * as React from "react"
import { Compass } from "lucide-react"

import { DefinitionChip } from "./definition"
import { WorldDefinition, type WorldDefinitionData } from "./world-definition"

export interface WorldChipProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onClick"> {
  /** The World it names. Its `name` is the chip's text. */
  world: WorldDefinitionData
  /** `board`: outlined, beside a board's other chips. `inline`: borderless, in a line of text ("Reads in …"). */
  variant?: "board" | "inline"
  /** Which edge of the chip the definition lines up with. */
  align?: "start" | "end"
  /** The definition's link. The popover closes as it fires. */
  onAction?: (id: string) => void
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

/**
 * A World's name, read-only: the World a board reads, or the one an answer
 * read in. 🧭 and the name, with no chevron, because it does not switch
 * anything. A click (or Enter, or a tap) opens its {@link WorldDefinition}
 * below it; the chip stays lit while it is open. A broken World tints it.
 */
export const WorldChip = React.forwardRef<HTMLButtonElement, WorldChipProps>(
  ({ world, onAction, ...props }, ref) => (
    <DefinitionChip
      ref={ref}
      icon={<Compass aria-hidden />}
      name={world.name}
      label={`World ${world.name}: what this World sees`}
      hint="What this World sees"
      tone={world.warning ? "warning" : "none"}
      cardLabel={`World ${world.name}`}
      {...props}
    >
      {(close) => (
        <WorldDefinition
          {...world}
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
  ),
)
WorldChip.displayName = "WorldChip"
