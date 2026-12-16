import * as React from "react"
import { Shield } from "lucide-react"

import { cn } from "../../lib/utils"
import { Badge } from "../ui/badge"
import { AccessLevelBadge, type FieldLevel, type FileAccess } from "./access-level"
import {
  ConditionLines,
  DefinitionCard,
  Note,
  type DefinitionAction,
  type DefinitionBand,
  type TypeConditions,
} from "./definition"
import { PropertyRow } from "./property-list"

/** A row's value and a muted note after it. */
export interface PolicyFact {
  value: string
  note?: string
}

/** A word after the policy's name: what it is attached as, or its state. */
export interface PolicyTag {
  /** `Built-in`, `Job`, `Cap`, `Job and cap`, `Detached`. */
  label: string
  tone?: "muted" | "warning" | "destructive"
}

/** One model, or the rest of them, at the level the policy gives it. */
export interface PolicyRead {
  /** `airways › AirRoutes`, `every other model`, `every model of every Graph you own`. */
  target: string
  level: FieldLevel
  /** Lower when sent: the cap's level, where it is stricter than the job's (`Readable` in the job → `Metadata only` when sent). */
  sent?: FieldLevel
  /** Muted, after: `sent as stand-ins, AUTHOR_NAME_1`. */
  note?: string
}

/** One file path at the access the policy gives it. */
export interface PolicyFile {
  /** `case-store › reports/**`. */
  path: string
  access: FileAccess
  /** Lower when sent: the cap's. */
  sent?: FileAccess
}

/** The MCP tools the policy's agents may call, each with its switch. */
export interface PolicyCalls {
  tools?: { name: string; state: "on" | "off" | "asks" }[]
  /** Invana's own tools, which every policy allows. */
  own?: boolean
}

/** Where the assistant's LLM steps go, and the cap that limits them there. */
export interface PolicySendsTo {
  /** The LLM provider: `anthropic-main`. */
  destination: string
  /** `claude-sonnet-5-5`. */
  model: string
  where?: "cloud" | "private"
  /** The policy attached to it as its cap: `Cloud safe`, `this policy`. */
  cap?: string
  /** It has no cap, so nothing may be sent there: said in the destructive colour. */
  uncapped?: boolean
  /** Muted, after: `stays in your network`, `gets no field`. */
  note?: string
}

/** Why the assistant cannot work under this policy, or a change it should know of, shown before the rows. */
export interface PolicyWarning {
  /**
   * `no-job`: no policy is the agent's job, every step is refused. `no-cap`: where it sends has no cap,
   * every LLM step is refused. `detached`: it was detached during this conversation. `changed`: a new
   * version applies from now. `not-covered`: it names no model of this Graph.
   */
  kind: "no-job" | "no-cap" | "detached" | "changed" | "not-covered"
  title?: string
  message: string
}

/**
 * What a policy lets the assistant read, call and send, as JSON: every value
 * already worded by the caller. A field left out is a row not drawn.
 *
 * Disclosure only: what may leave, and to where. The scope a read runs in — its
 * models, types and records — is the World's ({@link WorldDefinitionData}), and
 * never repeated here. Who else uses the policy, and its history, are Access's.
 */
export interface PolicyDefinitionData {
  name: string
  tags?: PolicyTag[]
  description?: string
  /** `Changed 2 Dec by you · v4`. */
  meta?: string
  warning?: PolicyWarning
  /** The cap is stricter than the job here: the rows show both sides. */
  capLowers?: { title?: string; message: string }
  /** Each model's level. */
  reads?: PolicyRead[]
  /** Which records, per type, with what the engine counted. */
  records?: TypeConditions[]
  /** File paths; an empty list reads "none". */
  files?: PolicyFile[]
  calls?: PolicyCalls
  sendsTo?: PolicySendsTo
  /** A limit this conversation set: it can lower, never raise. */
  lowered?: PolicyFact
  /** The Graphs it covers, shown only when it does not cover this one. */
  graphs?: PolicyFact
  action?: DefinitionAction
}

export interface PolicyDefinitionProps
  extends PolicyDefinitionData,
    Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  /** The foot link, and the `open in Access` of records cut short. */
  onAction?: (id: string) => void
}

/** An access rung inside a row: the badge, kept to the row's height. */
function Level({ level, label }: { level: FieldLevel | FileAccess; label?: string }) {
  return <AccessLevelBadge level={level} label={label} className="h-5 px-1.5 align-middle" />
}

const TOOL: Record<"on" | "off" | "asks", { word: string; className: string }> = {
  on: { word: "on", className: "text-muted-foreground" },
  off: { word: "off", className: "text-destructive" },
  asks: { word: "asks you first", className: "text-info" },
}

const TAG_TONE = { muted: "muted", warning: "warning", destructive: "destructive" } as const

/**
 * What a policy lets the assistant read, call and send — the job of the agent
 * answering, under the cap of where it sends — as a card: its name and tags, a
 * state that stops the assistant first, then a row for each thing the policy
 * uses (each model's level, which records, files, tools, where it sends and the
 * cap there, a limit this conversation set) and a link to Access.
 *
 * Disclosure, not scope: what may leave, and to where. The scope a read runs in
 * is a World's, drawn by {@link WorldDefinition} on the same base; the two sit
 * side by side ("Reads in 🧭 World · under 🛡 Policy") and never repeat each
 * other. A run's refusal is not drawn here: the conversation's `RefusalCard`
 * says it. Read-only and engine-free ({@link PolicyDefinitionData}).
 * {@link PolicyChip} opens it in a popover.
 */
export const PolicyDefinition = React.forwardRef<HTMLElement, PolicyDefinitionProps>(
  (
    {
      name,
      tags,
      description,
      meta,
      warning,
      capLowers,
      reads,
      records,
      files,
      calls,
      sendsTo,
      lowered,
      graphs,
      action,
      onAction,
      ...props
    },
    ref,
  ) => {
    const open = action && onAction ? () => onAction(action.id) : undefined
    const bands: DefinitionBand[] = [
      // A new version is news, not a stop: it is told, not warned of.
      ...(warning
        ? [{ tone: warning.kind === "changed" ? ("info" as const) : ("warning" as const), title: warning.title, message: warning.message }]
        : []),
      ...(capLowers ? [{ tone: "info" as const, title: capLowers.title, message: capLowers.message }] : []),
    ]
    return (
      <DefinitionCard
        ref={ref}
        aria-label={`Policy ${name}`}
        icon={<Shield aria-hidden />}
        name={name}
        tags={tags?.map((t) => (
          <Badge key={t.label} variant="outline" tone={TAG_TONE[t.tone ?? "muted"]} className="h-5 px-1.5 font-normal">
            {t.label}
          </Badge>
        ))}
        description={description}
        meta={meta}
        bands={bands}
        action={action}
        onAction={onAction}
        data-warning={warning?.kind}
        {...props}
      >
        {reads ? (
          <PropertyRow label="Reads">
            {reads.length ? (
              <span className="flex flex-col gap-1">
                {reads.map((r) => (
                  <span key={r.target}>
                    {r.target} <Level level={r.level} />
                    {r.sent ? (
                      <>
                        {" "}
                        <span className="text-muted-foreground">in the job →</span> <Level level={r.sent} />{" "}
                        <span className="text-muted-foreground">when sent</span>
                      </>
                    ) : null}
                    <Note>{r.note}</Note>
                  </span>
                ))}
              </span>
            ) : (
              "nothing"
            )}
          </PropertyRow>
        ) : null}
        {records?.length ? (
          <PropertyRow label="Records">
            <ConditionLines types={records} onOpen={open} openLabel="open in Access" />
          </PropertyRow>
        ) : null}
        {files ? (
          <PropertyRow label="Files">
            {files.length ? (
              <span className="flex flex-col gap-1">
                {files.map((f) => (
                  <span key={f.path}>
                    {f.path} <Level level={f.access} />
                    {f.sent ? (
                      <>
                        {" "}
                        <span className="text-muted-foreground">in the job →</span> <Level level={f.sent} />{" "}
                        <span className="text-muted-foreground">when sent</span>
                      </>
                    ) : null}
                  </span>
                ))}
              </span>
            ) : (
              "none"
            )}
          </PropertyRow>
        ) : null}
        {calls ? (
          <PropertyRow label="Calls">
            {calls.tools?.length ? (
              <span className="flex flex-col gap-0.5">
                {calls.tools.map((t) => (
                  <span key={t.name}>
                    {t.name} <span className={TOOL[t.state].className}>· {TOOL[t.state].word}</span>
                  </span>
                ))}
                {calls.own ? <span className="text-muted-foreground">and Invana's own tools</span> : null}
              </span>
            ) : calls.own ? (
              <>
                Invana's own tools<Note>no MCP tools</Note>
              </>
            ) : (
              "nothing"
            )}
          </PropertyRow>
        ) : null}
        {sendsTo ? (
          <PropertyRow label="Sends to">
            {sendsTo.destination} · {sendsTo.model}
            {sendsTo.where ? (
              <span className={cn(sendsTo.where === "private" ? "text-success" : "text-muted-foreground")}>
                {" "}
                · {sendsTo.where === "private" ? "Private" : "Cloud"}
              </span>
            ) : null}
            <Note>{sendsTo.note}</Note>
            {sendsTo.cap ? <span className="block text-muted-foreground">capped by {sendsTo.cap}</span> : null}
            {sendsTo.uncapped ? (
              <span className="block text-destructive">no cap: nothing may be sent there</span>
            ) : null}
          </PropertyRow>
        ) : null}
        {lowered ? (
          <PropertyRow label="Lowered">
            {lowered.value}
            <Note>{lowered.note}</Note>
          </PropertyRow>
        ) : null}
        {graphs ? (
          <PropertyRow label="Graphs">
            {graphs.value}
            <Note>{graphs.note}</Note>
          </PropertyRow>
        ) : null}
      </DefinitionCard>
    )
  },
)
PolicyDefinition.displayName = "PolicyDefinition"
