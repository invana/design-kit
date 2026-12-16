import type { PolicyDefinitionData, WorldDefinitionData } from "@invana/ui"
import type {
  FlowId,
  PatternId,
  StageId,
} from "../grammar"
import type {
  AnswerKind,
  ActionOption,
  AlertOptions,
  AnswerOptionsByKind,
  ApprovalOptions,
  AskOptionsByKind,
  AskSpec,
  AskState,
  AskText,
  AskValueByKind,
  BlockOptionsByKind,
  CannotOptions,
  CaveatNoteOptions,
  CaveatOptions,
  CaveatTone,
  Cell,
  ChoiceFigure,
  ChoiceOption,
  CitationSource,
  CitationsOptions,
  Column,
  ConfirmOptions,
  CostFigure,
  EntityOptions,
  Figure,
  FileItem,
  ForkOptions,
  FormOptions,
  HypothesisOptions,
  InterpretationOptions,
  LongOptions,
  MethodOptions,
  MetricOptions,
  ModelSpecOptions,
  MultiOptions,
  MultistepOptions,
  NarrativeOptions,
  NumberOptions,
  PeriodOptions,
  PlanOptions,
  ProposalOptions,
  QuickOptions,
  QuickPick,
  RangeOptions,
  RecordRow,
  ScaleOptions,
  ScopeOptions,
  ScopePart,
  ShortOptions,
  SingleOptions,
  SuggestionsOptions,
  Tone,
  TraceIoRow,
  TraceOptions,
  TraceStep,
  TypedValue,
  WeightsOptions,
} from "@invana/blocks"

export type {
  ActionOption,
  AnswerOptionsByKind,
  ApprovalOptions,
  AskOptionsByKind,
  AskSpec,
  AskState,
  AskText,
  AskValueByKind,
  BlockOptionsByKind,
  CannotOptions,
  CaveatNoteOptions,
  CaveatOptions,
  CaveatTone,
  Cell,
  ChoiceFigure,
  ChoiceOption,
  CitationSource,
  CitationsOptions,
  Column,
  ConfirmOptions,
  CostFigure,
  EntityOptions,
  Figure,
  FileItem,
  ForkOptions,
  FormOptions,
  HypothesisOptions,
  InterpretationOptions,
  LongOptions,
  MethodOptions,
  MetricOptions,
  ModelSpecOptions,
  MultiOptions,
  MultistepOptions,
  NarrativeOptions,
  NumberOptions,
  PeriodOptions,
  PlanOptions,
  ProposalOptions,
  QuickOptions,
  QuickPick,
  RangeOptions,
  RecordRow,
  ScaleOptions,
  ScopeOptions,
  ScopePart,
  ShortOptions,
  SingleOptions,
  SuggestionsOptions,
  Tone,
  TraceIoRow,
  TraceOptions,
  TraceStep,
  TypedValue,
  WeightsOptions,
}

/**
 * A conversation is **data**, like a board. Everything in this file is
 * JSON-serialisable: the API sends a {@link ConversationSpec}, then patches;
 * the component renders whatever spec it is given and sends events back.
 *
 * The shapes are fixed by the Design Kit Spec. An block fixes the type of
 * the value that comes back; a block fixes the options it reads; a
 * pattern fixes which blocks an answer has. A screen that needs more is a
 * grammar change or a new block, never an extra field here.
 */

// ── values ──────────────────────────────────────────────────────────────────






/** Everything a block carries apart from its options. */
export interface BlockBase {
  /** The line under a block — `kg/ha per step of each trait`. */
  caption?: string
  /** `warn` when the line is a warning — `North rests on 9 stores · indicative`. */
  captionTone?: Tone
  /**
   * `loading` draws the block's skeleton while its data is on the way; `empty`
   * says there is nothing to draw, in `emptyText`. The card's header stays in both.
   */
  status?: "loading" | "empty"
  /** What is missing, said out loud — `No renewals fell due in September`. */
  emptyText?: string
  /** Follow-ups under an empty block that would find something — `Search “Acme”`. */
  emptySuggestions?: string[]
}

export type BlockSpec = {
  [P in AnswerKind]: BlockBase & { kind: P } & AnswerOptionsByKind[P]
}[AnswerKind]

// ── the envelope ────────────────────────────────────────────────────────────

/**
 * What every analytic answer states, in the same place. These sit on the
 * answer, never as free blocks, so no answer can forget one or move it.
 */
export interface Envelope {
  /** Period, filters and population, exactly as applied. */
  scope?: string[]
  /** How many records the answer rests on. Zero is said, never left out. */
  grounding?: { records: number; noun: string }
  /** When the data was last loaded — `28 Sep 06:00`. Shown as `as of …`. */
  freshness?: string
  /** The formula, query or model behind the figure. */
  method?: string
  caveats?: { label: string; text: string }[]
}

// ── turns ───────────────────────────────────────────────────────────────────

/**
 * `running` is being produced; `partial` is answered in part — settled, the
 * rest in the background or not to be had; `stopped` was interrupted.
 */
export type AnswerState = "running" | "partial" | "complete" | "cannot" | "error" | "stopped"

export interface AnalystTurn {
  id: string
  role: "analyst"
  text: string
  /** What the prompt was about — carried scope, a selection. */
  context?: string[]
  /** When it was sent, as an ISO 8601 time. */
  at?: string
}

export interface AskTurn {
  id: string
  role: "assistant"
  kind: "ask"
  stage: StageId
  state: AskState
  ask: AskSpec
  /** The analyst's reply, once answered. Its type is fixed by the block. */
  value?: unknown
  /** When it was answered, as an ISO 8601 time. Shown as `just now`, `2 min ago`. */
  answeredAt?: string
  /** How long a pending ask has been left, already worded — `parked 1 min`. */
  waiting?: string
}

export interface AnswerTurn {
  id: string
  role: "assistant"
  kind: "answer"
  state: AnswerState
  flow?: FlowId
  pattern?: PatternId
  /** The word on the card's header strip — `chart`, `ranked`. */
  label?: string
  /** What the card shows — `P&L attribution, £M`. */
  title?: string
  /** The right of the header strip when nothing is cited — `3 files · 166 KB`. */
  aside?: string
  envelope?: Envelope
  /** Streamed while the answer runs; kept as the record of what was done. */
  trace?: TraceStep[]
  blocks: BlockSpec[]
  /** When the run started, as an ISO 8601 time. A running answer counts up from it. */
  startedAt?: string
  /** When it settled, as an ISO 8601 time. */
  at?: string
  /** How long the run took, in ms — `Answered in 1.4 s`. */
  duration?: number
  /** The run's facts in one line — `local · qwen3-27b · 14 rows · query 1.4 s`. */
  meta?: string
  /** What the run produced, outside the thread, and what can be done with it. */
  outcome?: Outcome
  /** The run in counters. Its report icon shows them under the answer. */
  report?: RunReport
  /** How the analyst rated it — `1` good, `-1` not what they wanted. Sent as a `rate` event. */
  rating?: number
}

/**
 * What a run did, counted by the API as it settles — the session only words
 * these. Drawn inline under the answer when its report is opened.
 */
export interface RunReport {
  /** The run's id — `7c3e10`. */
  id?: string
  /** Settled, or still counting. @default true */
  final?: boolean
  /** Tool calls made. */
  calls: number
  /** Of them, the ones that only read. */
  reads: number
  /** Of them, the ones that proposed or wrote. */
  writes: number
  failed: number
  /** Proposed changes and over-limit reads the analyst approved. */
  approved: number
  /** Rows read from the data. */
  rows: number
  /** Files read from the data. */
  files?: number
  /** Calls to the LLM. */
  llmCalls?: number
  tokens: { in: number; out: number }
  /** How long the run took, in ms. */
  duration?: number
  /** Of it, how long the run waited on the analyst, in ms. */
  waited?: number
  /** The line under a figure, by its name — `{ failed: "fixed on retry" }`. */
  captions?: Partial<Record<RunFigure, string>>
  /** The same, per connection the run reached; the LLM's provider among them. */
  connections?: RunConnection[]
  /** What went wrong or needed the analyst, each pointing at its step. */
  issues?: { tone: "error" | "warning" | "success"; text: string; step?: string }[]
  /** What left for the LLM, by what it was — and, when counted, `chars` of `count` values. */
  sent?: { label: string; count?: number; chars?: number }[]
  /** What the run read and kept back from the LLM — `41,906 departure rows: counted in Postgres`. */
  notSent?: string[]
  /** Connections the session may reach that the run did not touch. */
  untouched?: string[]
}

/** The figures a run report shows, by name. */
export type RunFigure =
  | "calls"
  | "reads"
  | "writes"
  | "failed"
  | "approved"
  | "rows"
  | "files"
  | "connections"
  | "llmCalls"
  | "tokensIn"
  | "tokensOut"
  | "duration"

/** One connection's part in a run. */
export interface RunConnection {
  name: string
  calls: number
  /** Of the calls, the ones that only read; and the ones that wrote. */
  reads?: number
  writes?: number
  failed?: number
  /** Rows read, or files when `files` is set. */
  rows: number
  files?: number
  /** Rows or values handed back to the run. */
  returned?: number
  /** For the LLM's provider: tokens in and out, in place of rows. */
  tokens?: { in: number; out: number }
}

/**
 * What a run produced, outside the thread — `14 nodes · 212 relationships`
 * with `Load to canvas`; or, when it failed, what to do next. Each action is
 * sent as an `action` event.
 */
export interface Outcome {
  text?: string
  actions?: ActionOption[]
}

/**
 * A line across the thread that is nobody's turn — where a forked conversation
 * carries on from another, or that earlier turns were cleared. `action` draws
 * a link after `text`, dispatched as `{ type: "action", turn, action: action.id }`.
 */
export interface NoteTurn {
  id: string
  role: "note"
  /** The line's words — `Forked after turn 3 from`. */
  text: string
  /** A link after the words — the board it was forked from. */
  action?: { id: string; label: string }
}

export type Turn = AnalystTurn | AskTurn | AnswerTurn | NoteTurn

/** One conversation in the host's list of conversations — JSON, like everything else. */
export interface ConversationSummary {
  id: string
  /** What it was about — the first question, or the title the host gave it. */
  title: string
  /** When it was last used, as an ISO 8601 time. Shown as `2 min ago`. */
  at?: string
  /** What else to say under the title — `claude-sonnet-5-5 · 4 questions`. */
  meta?: string
}

export interface ConversationSpec {
  id: string
  title?: string
  /** Scope carried by the whole thread, until a turn changes it. */
  scope?: Record<string, string>
  /**
   * Who is answering, what it can reach, what it may spend and the rules it
   * runs under — sent with the spec for the host's header (`AgentHeader`,
   * passed as `header`). The session itself draws none of them.
   */
  agent?: AgentSpec
  /** The data this session can reach. Set when the session starts; never changed by a turn. */
  access?: AccessSpec
  /** Tokens spent in this session, of the budget it was given. Tokens, never money. */
  budget?: { used: number; limit: number }
  /** The rules the session runs under — read-only here; changed in the host's settings. */
  governance?: GovernanceSpec
  /** What the composer offers besides the text — mode, model, timeout, files. */
  composer?: ComposerSpec
  turns: Turn[]
}

// ── the agent, its data and its rules ───────────────────────────────────────

export interface AgentSpec {
  /** `Analyst`. */
  name: string
  /** `v2`. */
  version?: string
  /** `sonnet-5.5`. */
  model?: string
}

/** One published model, and what this session may do with it. */
export interface AccessModel {
  id: string
  name: string
  /**
   * Records this session can see, after its slice. Left out while the count is
   * on its way; the API keeps it current with `set-records`.
   */
  records?: number | null
  /** `["read"]`, `["read", "write"]`, or `"denied"`. */
  access: string[] | "denied"
  /** What the session's view is narrowed to — `time 2019 → now · axis announced_at`. */
  slice?: string
}

/**
 * The data a session can reach. `world` is the whole graph the session opened
 * on; `group` is an access group's share of it, named in `label`.
 */
export interface AccessSpec {
  kind: "world" | "group"
  /** `Accounts graph`, `Finance-EU`. */
  label: string
  models?: AccessModel[]
  /**
   * The World the session reads in — its **scope**: what a read is about. Drawn
   * as the strip's `Reads in` chip; when set, the header stops naming the World,
   * so it is said once. Never carries disclosure: that is `policy`.
   */
  world?: WorldDefinitionData
  /**
   * The policy the session works under — its **disclosure**: what may leave, and
   * to whom. Drawn as the strip's `under` chip. Never repeats the World's scope.
   */
  policy?: PolicyDefinitionData
  /** Steps the policy blocked in this conversation, counted on its chip. */
  blocked?: number
}

export interface GovernanceSpec {
  /** The strictest rule in force, as the badge says it — `Read-only`, `Governed`. */
  summary: string
  /** The rules, in order — `Permissions: read-only`, `Retention: 30 days`. */
  rules?: { label: string; value: string }[]
  /** Where data may leave to, per destination, and what may go. */
  egress?: { to: string; classes?: string[] }[]
}

// ── the composer ────────────────────────────────────────────────────────────

/** One choice of a composer control. */
export interface ComposerOption {
  value: string
  label: string
  /** The composer's placeholder while this is picked — `MATCH (n) WHERE … RETURN n`. */
  placeholder?: string
  /** Set the prompt in mono while this is picked — a query language. */
  mono?: boolean
  /** Options sharing a group are listed under its heading — the LLMs of one provider. */
  group?: string
  /** Muted after the label — `the default · tools`. */
  hint?: string
  /** Listed, but not to be picked. */
  disabled?: boolean
}

/**
 * A select in the composer's toolbar — `Natural Language`, `local · qwen3-27b`,
 * `2m`. What is picked is sent with every prompt, under its `id`.
 */
export interface ComposerControl {
  id: string
  /** Its accessible name and tooltip — `Model`, `LLM + query timeout`. */
  label: string
  options: ComposerOption[]
  /** Picked at first. Defaults to the first option. */
  default?: string
  /** The host holds the value: what is shown, whatever was picked. A pick is still sent as `setting`. */
  value?: string
  /** `start` sits with the text controls; `end` beside send. @default "start" */
  align?: "start" | "end"
  /** An icon before the value: the path data of a 16×16 stroked icon. */
  icon?: string
  /** Muted: a setting, not the mode. */
  quiet?: boolean
  /** A line at the top of the open list — what the choice means. */
  note?: string
  /** What the trigger says when nothing matches the value. */
  placeholder?: string
}

/**
 * A fact the composer shows but does not offer — the LLM the picked agent runs
 * on. Clicking it sends `readout` with its id, so the host can open where it is
 * changed.
 */
export interface ComposerReadout {
  id: string
  /** Its accessible name and tooltip — `The agent's LLM, change it on the agent`. */
  label: string
  /** What it says, in mono — `claude-sonnet-5-5`. */
  text: string
  /** A dot before the text, in a status tone — `warning` for Cloud, `success` for Private. */
  tone?: "success" | "warning" | "info" | "muted"
  /** What the dot means, read by screen readers — `Cloud`. */
  toneLabel?: string
}

/** Something the analyst added for the assistant to look at — a type, a stitch — as a chip above the composer. */
export interface ComposerContext {
  /** Sent with each prompt's `context`, and with `remove-context`. */
  id: string
  /** What the chip says — `airport`, `Hashtag.tag ≡ airport.code`. */
  label: string
  /** What it is, muted before the label — `type`, `stitch`. */
  kind?: string
}

export interface ComposerSpec {
  placeholder?: string
  /** The text box's accessible name — `Ask the assistant`. @default "Message" */
  label?: string
  controls?: ComposerControl[]
  /** Facts after the controls, read-only — the LLM an agent runs on. */
  readouts?: ComposerReadout[]
  /**
   * What the next prompt is about, as removable chips above the composer.
   * Their ids go with the prompt as `context`; a chip's × sends
   * `remove-context`. The host adds and removes them: the chips are its state.
   */
  context?: ComposerContext[]
  /** Offer attaching files; `accept` is the input's accept list. */
  attach?: boolean | { accept?: string; multiple?: boolean }
  /**
   * Why the turn is held on the person — `Waiting for your approval`. Set, the
   * prompt cannot be sent and the controls are fixed; the reason shows beside
   * **Stop**, which ends the turn. Unset once the turn goes on.
   */
  held?: string
  /**
   * Problems the person must fix before the assistant can do what they ask —
   * `Claude can't reach Landscape.` — as the `alert` block draws them, above
   * the prompt, until the host takes them away. An action is sent as an
   * `action` event whose `turn` is `composer`.
   */
  alerts?: AlertOptions[]
}
