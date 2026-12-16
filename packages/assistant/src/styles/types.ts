import type * as React from "react"

import type { RegistryOverrides } from "../conversations/registry"
import type { ConversationEvent, ConversationEventType } from "../protocol/events"
import type { PatchSource } from "../protocol/stream"
import type { AnswerState, ConversationSpec } from "../protocol/types"

/** The event of one type — `ChatSessionEventOf<"reply">` is `{ type: "reply"; turn; value }`. */
export type ChatSessionEventOf<T extends ConversationEventType> = Extract<ConversationEvent, { type: T }>

type Camel<S extends string> = S extends `${infer Head}-${infer Rest}` ? `${Head}${Capitalize<Camel<Rest>>}` : S

/**
 * One typed callback per event: `onPrompt`, `onReply`, `onAction`,
 * `onOpenRun`, `onRate`, `onStop`, … Each receives exactly its event. They are
 * derived from {@link ConversationEvent}, so an event added to the protocol
 * gets its callback here with no other change.
 */
export type ChatSessionHandlers = {
  [T in ConversationEventType as `on${Capitalize<Camel<T>>}`]?: (event: ChatSessionEventOf<T>) => void
}

/**
 * The glyphs the session draws. The kit ships no icon set: pass your own nodes
 * (`{ send: <ArrowUp /> }`); anything left out falls back to a text glyph.
 */
export interface ChatSessionIcons {
  /** Before the title in the header. */
  session: React.ReactNode
  send: React.ReactNode
  stop: React.ReactNode
  attach: React.ReactNode
  close: React.ReactNode
  retry: React.ReactNode
  copy: React.ReactNode
  steps: React.ReactNode
  /** The header's History: back to the list of conversations. */
  history: React.ReactNode
  /** The header's New conversation. */
  newChat: React.ReactNode
  /** The answer's run report, beside Steps. */
  report: React.ReactNode
  rateUp: React.ReactNode
  rateDown: React.ReactNode
}

/**
 * The actions on a settled answer, beside its time. `retry` is sent as
 * `retry`, `copy` as `copy` (and written to the clipboard), `steps` as
 * `toggle-steps`, `report` as `open-run` (drawn only when the host handles
 * `onOpenRun`), `rate` as `rate`.
 */
export type ChatSessionBuiltInAction = "retry" | "copy" | "steps" | "report" | "rate"

/** An action of your own on a settled answer, sent as an `action` event with its `id`. */
export interface ChatSessionCustomAction {
  id: string
  /** Its accessible name and tooltip. */
  label: string
  icon: React.ReactNode
  /** Only on answers in these states. Every settled state when left out. */
  states?: AnswerState[]
  /**
   * `hover` draws it only while the answer is hovered or holds keyboard focus —
   * an act that is offered, not urged, such as forking. Hidden, it takes no
   * room; first in `actions`, it appears beside the others without moving them.
   * Always drawn when left out.
   */
  reveal?: "hover"
}

export type ChatSessionAnswerAction = ChatSessionBuiltInAction | ChatSessionCustomAction

export const DEFAULT_ANSWER_ACTIONS: ChatSessionAnswerAction[] = ["retry", "copy", "steps", "report", "rate"]

export interface ChatSessionProps extends ChatSessionHandlers {
  /**
   * The whole conversation, as JSON — what the API sends. Controlled: apply
   * patches to it (`applyPatch`, `useChatSession`) and pass the result, or
   * hand the patches over as `stream`.
   */
  spec: ConversationSpec
  /**
   * Every event, whatever its type, after its own callback — the one place to
   * forward everything to an API.
   */
  onEvent?: (event: ConversationEvent) => void
  /**
   * Patches to apply as they arrive — a streaming fetch (`fromNdjson`), an
   * EventSource (`fromEventSource`), a generator, or a recorded script
   * (`playScript`). The session draws `spec` with them applied; a new `spec`
   * starts over from it. Stopping ends the stream and records how far it got.
   *
   * Pass a function, `(signal) => source`, to open the source afresh each time
   * the session mounts — a generator can be read only once. Keep it stable
   * (module scope, `useCallback`): a new one starts a new stream.
   */
  stream?: PatchSource | ((signal: AbortSignal) => PatchSource) | null
  /** The stream ended; `spec` is the conversation as it left it. */
  onStreamEnd?: (spec: ConversationSpec) => void
  /** A patch did not apply, or the source failed. The stream stops there. */
  onStreamError?: (error: unknown) => void
  /** Renderers and traits of your own asks and blocks, merged over the built-ins. */
  registry?: RegistryOverrides
  icons?: Partial<ChatSessionIcons>
  /**
   * The actions beside a settled answer's time, in order — the built-ins by
   * name, yours as `{ id, label, icon }`. `[]` shows none.
   * @default ["retry", "copy", "steps", "report", "rate"]
   */
  actions?: ChatSessionAnswerAction[]
  /**
   * The clock, in ms. Left out, the session ticks while anything runs so
   * elapsed times move; a story passes a fixed one to read the same every run.
   */
  now?: number
  /** Shows a close control in the header. */
  onClose?: () => void
  /**
   * The header. `true` draws the session's own — title, the World, History
   * (when `onHistory` is set), New (`onNewConversation`) and close;
   * `false` draws none; any node is drawn in its place, so a host composes
   * its own header from whatever it needs. Whatever it is, `SessionAccess`
   * ("Reads in … under …") follows it when `spec.access` has a World or policy.
   * @default true when the spec has a title
   */
  header?: boolean | React.ReactNode
  /** Shown when the spec has no turns yet. */
  emptyState?: React.ReactNode
  className?: string
}

/** What a parent can do to a session it holds a ref to. */
export interface ChatSessionHandle {
  /** Scroll a turn into view. */
  scrollToTurn: (turnId: string) => void
  /** Open or fold an answer's steps. */
  showSteps: (turnId: string, open?: boolean) => void
  /** Open one step's record — what went in and came out. */
  openStep: (turnId: string, stepId: string) => void
  /** Focus the composer. */
  focusComposer: () => void
}
