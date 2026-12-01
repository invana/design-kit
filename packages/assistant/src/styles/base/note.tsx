import type { ConversationEvent } from "../../protocol/events"
import type { NoteTurn } from "../../protocol/types"

/**
 * A note across the thread: a rule each side of its words, and a link when it
 * has an action — `Forked after turn 3 from Busiest airports`.
 */
export function NoteLine({ turn, onEvent }: { turn: NoteTurn; onEvent: (event: ConversationEvent) => void }) {
  return (
    <div role="separator" className="flex items-center gap-2 text-xs text-muted-foreground">
      <span aria-hidden="true" className="h-px flex-1 bg-border" />
      <span className="min-w-0 text-center">
        {turn.text}
        {turn.action ? (
          <>
            {" "}
            <button
              type="button"
              className="cursor-pointer text-primary underline-offset-2 hover:underline"
              onClick={() => onEvent({ type: "action", turn: turn.id, action: turn.action!.id })}
            >
              {turn.action.label}
            </button>
          </>
        ) : null}
      </span>
      <span aria-hidden="true" className="h-px flex-1 bg-border" />
    </div>
  )
}
