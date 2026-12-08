import { ANSWER_KINDS, ASK_KINDS, FLOWS, PATTERNS, STAGES } from "../grammar"
import type { AnswerTurn, ConversationSpec } from "./types"

/**
 * What the compiler cannot see: a spec that arrived off the wire.
 *
 * `error` means the spec breaks the contract — an unknown block, a turn with
 * no id, an envelope field sent as a free block. `warning` means the spec is
 * valid but an answer does not match its pattern, which is how a change
 * explanation without a bridge gets noticed in fixtures and in development.
 */
export interface ValidationIssue {
  level: "error" | "warning"
  /** The turn the issue is on, when there is one. */
  turn?: string
  message: string
}

export interface ValidateOptions {
  /** Kinds a consumer registered beyond the grammar's. */
  extraAsks?: string[]
  extraBlocks?: string[]
}

const ASK_IDS = new Set<string>(ASK_KINDS)
const BLOCK_IDS = new Set<string>(ANSWER_KINDS)
const STAGE_IDS = new Set<string>(STAGES.map((s) => s.id))
const FLOW_IDS = new Set<string>(FLOWS.map((f) => f.id))
const PATTERN_BY = new Map<string, readonly string[]>(PATTERNS.map((p) => [p.id, p.blocks]))

const ASK_STATES = new Set(["pending", "answered", "skipped", "superseded", "expired"])
const ANSWER_STATES = new Set(["running", "partial", "complete", "cannot", "error", "stopped"])
const STEP_STATES = new Set(["done", "running", "pending", "failed", "waiting", "retrying", "stopped"])

const notIso = (value: unknown) => value !== undefined && (typeof value !== "string" || Number.isNaN(Date.parse(value)))

/**
 * Blocks a pattern names that the answer carries elsewhere: the envelope, or
 * the answer's own `trace`. Sent as blocks they are an error.
 */
const CARRIED: Record<string, (a: AnswerTurn) => boolean> = {
  scope: (a) => !!a.envelope?.scope?.length,
  method: (a) => !!a.envelope?.method,
  caveat: (a) => !!a.envelope?.caveats?.length,
  trace: (a) => !!a.trace?.length,
}

/** Blocks any answer may add to its pattern: the words, the sources, and a problem the person can fix. */
const ANYWHERE = new Set(["narrative", "citations", "alert"])

function checkPattern(turn: AnswerTurn, issues: ValidationIssue[]) {
  if (!turn.pattern) return
  const expected = PATTERN_BY.get(turn.pattern)
  if (!expected) return
  const present = new Set<string>(turn.blocks.map((b) => b.kind))
  for (const kind of expected) {
    const carried = CARRIED[kind]
    const has = carried ? carried(turn) : present.has(kind)
    if (!has) {
      issues.push({
        level: "warning",
        turn: turn.id,
        message: `Pattern "${turn.pattern}" expects "${kind}", which this answer does not have.`,
      })
    }
  }
  for (const kind of present) {
    if (!expected.includes(kind) && !ANYWHERE.has(kind)) {
      issues.push({
        level: "warning",
        turn: turn.id,
        message: `Block "${kind}" is not part of pattern "${turn.pattern}".`,
      })
    }
  }
}

export function validate(spec: ConversationSpec, options: ValidateOptions = {}): ValidationIssue[] {
  const issues: ValidationIssue[] = []
  const error = (message: string, turn?: string) => issues.push({ level: "error", turn, message })
  const asks = new Set([...ASK_IDS, ...(options.extraAsks ?? [])])
  const blocks = new Set([...BLOCK_IDS, ...(options.extraBlocks ?? [])])

  if (typeof spec?.id !== "string" || !spec.id) error("The conversation has no id.")
  const controls = spec?.composer?.controls ?? []
  const controlIds = new Set<string>()
  for (const control of controls) {
    if (!control?.id) error("A composer control has no id.")
    else if (controlIds.has(control.id)) error(`Composer control id "${control.id}" is used twice.`)
    else controlIds.add(control.id)
    if (!control?.options?.length) error(`Composer control "${control?.id}" has no options.`)
    else if (control.default !== undefined && !control.options.some((o) => o.value === control.default)) {
      error(`Composer control "${control.id}" defaults to "${control.default}", which is not one of its options.`)
    }
  }
  const contextIds = new Set<string>()
  for (const chip of spec?.composer?.context ?? []) {
    if (!chip?.id) error("A composer context chip has no id.")
    else if (contextIds.has(chip.id)) error(`Composer context id "${chip.id}" is used twice.`)
    else contextIds.add(chip.id)
  }
  if (!Array.isArray(spec?.turns)) {
    error("The conversation has no turns array.")
    return issues
  }

  const seen = new Set<string>()
  for (const turn of spec.turns) {
    const id = typeof turn?.id === "string" ? turn.id : undefined
    if (!id) {
      error("A turn has no id.")
      continue
    }
    if (seen.has(id)) error(`Turn id "${id}" is used twice.`, id)
    seen.add(id)

    if (turn.role === "analyst") {
      if (typeof turn.text !== "string" || !turn.text) error("An analyst turn has no text.", id)
      if (notIso(turn.at)) error(`at "${turn.at}" is not an ISO time.`, id)
      continue
    }
    if (turn.role === "note") {
      if (typeof turn.text !== "string" || !turn.text) error("A note has no text.", id)
      if (turn.action && (!turn.action.id || !turn.action.label)) error("A note's action has no id or label.", id)
      continue
    }
    if (turn.role !== "assistant") {
      error(`Unknown role "${(turn as { role?: string }).role}".`, id)
      continue
    }

    if (turn.kind === "ask") {
      if (!STAGE_IDS.has(turn.stage)) error(`Unknown stage "${turn.stage}".`, id)
      if (!ASK_STATES.has(turn.state)) error(`Unknown ask state "${turn.state}".`, id)
      if (!asks.has(turn.ask?.kind)) error(`Unknown ask block "${turn.ask?.kind}".`, id)
      if (turn.answeredAt !== undefined && Number.isNaN(Date.parse(turn.answeredAt))) {
        error(`answeredAt "${turn.answeredAt}" is not an ISO time.`, id)
      }
      if (turn.ask?.kind === "multistep") {
        for (const step of turn.ask.steps ?? []) {
          if (!asks.has(step.kind)) error(`Unknown ask block "${step.kind}" in step "${step.id}".`, id)
        }
      }
      continue
    }

    if (turn.kind === "answer") {
      if (!ANSWER_STATES.has(turn.state)) error(`Unknown answer state "${turn.state}".`, id)
      if (turn.flow && !FLOW_IDS.has(turn.flow)) error(`Unknown flow "${turn.flow}".`, id)
      if (turn.pattern && !PATTERN_BY.has(turn.pattern)) error(`Unknown pattern "${turn.pattern}".`, id)
      if (notIso(turn.at)) error(`at "${turn.at}" is not an ISO time.`, id)
      if (notIso(turn.startedAt)) error(`startedAt "${turn.startedAt}" is not an ISO time.`, id)
      const stepIds = new Set<string>()
      for (const step of turn.trace ?? []) {
        if (!STEP_STATES.has(step?.state)) error(`Unknown step state "${step?.state}" on "${step?.label}".`, id)
        if (notIso(step?.startedAt)) error(`Step "${step.label}" startedAt "${step.startedAt}" is not an ISO time.`, id)
        if (step?.id) {
          if (stepIds.has(step.id)) error(`Step id "${step.id}" is used twice.`, id)
          stepIds.add(step.id)
        }
      }
      for (const action of turn.outcome?.actions ?? []) {
        if (!action?.id || !action.label) error("An outcome action has no id or label.", id)
      }
      if (!Array.isArray(turn.blocks)) {
        error("An answer has no blocks array.", id)
        continue
      }
      for (const block of turn.blocks) {
        if (!blocks.has(block?.kind)) error(`Unknown block "${block?.kind}".`, id)
        else if (block.kind in CARRIED) {
          error(`"${block.kind}" is part of the answer, not a block: send it in the ${block.kind === "trace" ? `answer's "trace"` : "envelope"}.`, id)
        }
        if (block?.status !== undefined && block.status !== "loading" && block.status !== "empty") {
          error(`Unknown block status "${block.status as string}".`, id)
        }
        if (block?.status === "empty" && !block.emptyText) {
          error(`An empty "${block.kind}" block does not say what is missing in emptyText.`, id)
        }
      }
      checkPattern(turn, issues)
      continue
    }

    error(`Unknown assistant turn kind "${(turn as { kind?: string }).kind}".`, id)
  }
  return issues
}
