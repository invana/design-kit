'use strict';

var React2 = require('react');
var blocks = require('@invana/blocks');
var ui = require('@invana/ui');
var jsxRuntime = require('react/jsx-runtime');
var color = require('@invana/styling/color');

function _interopNamespace(e) {
  if (e && e.__esModule) return e;
  var n = Object.create(null);
  if (e) {
    Object.keys(e).forEach(function (k) {
      if (k !== 'default') {
        var d = Object.getOwnPropertyDescriptor(e, k);
        Object.defineProperty(n, k, d.get ? d : {
          enumerable: true,
          get: function () { return e[k]; }
        });
      }
    });
  }
  n.default = e;
  return Object.freeze(n);
}

var React2__namespace = /*#__PURE__*/_interopNamespace(React2);

// src/styles/chat-session.tsx
function answerToPage(turn) {
  const blocks$1 = turn.blocks.filter(
    (b) => blocks.BLOCK_RENDERERS[b.kind] != null && b.status !== "loading" && b.status !== "empty"
  );
  return { title: turn.title, sections: [{ blocks: blocks$1 }] };
}

// src/answers/index.ts
var EmissionCard = ui.EmissionCard;
var EmissionBody = ui.EmissionBody;
var EmissionHeader = ui.EmissionHeader;
var CitationMarker = ui.CitationMarker;
var TemplatePicker = ui.TemplatePicker;
var ChatSessionFrame = ui.ChatSession;
var ChatSessionCaret = ui.ChatSessionCaret;
var focus = /* @__PURE__ */ new Map();
var listeners = /* @__PURE__ */ new Set();
function set(turn, n2) {
  if (focus.get(turn) === n2) return;
  focus.set(turn, n2);
  listeners.forEach((l) => l());
}
function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
function useCiteFocus(turn, initial) {
  const pointed = React2__namespace.useSyncExternalStore(
    subscribe,
    () => focus.get(turn),
    () => void 0
  );
  return [pointed ?? initial, (n2) => set(turn, n2)];
}
function toEvent(turn, action, value, block) {
  switch (action) {
    case "reply":
      return { type: "reply", turn, value };
    case "change":
      return { type: "change", turn, value };
    case "skip":
      return { type: "skip", turn };
    case "prompt":
      return { type: "prompt", text: String(value) };
    case "scope": {
      const edit = value;
      return typeof edit?.part === "number" ? { type: "scope", turn, part: edit.part, value: edit.value } : void 0;
    }
    case "open":
      return block >= 0 ? { type: "open", turn, block } : void 0;
    case "action":
      return { type: "action", turn, action: String(value) };
    default:
      return value === void 0 ? { type: "action", turn, action } : { type: "action", turn, action, value };
  }
}
function answerBlock(kind) {
  const Renderer = blocks.BLOCK_RENDERERS[kind];
  function AnswerBlock({ turn, block, onEvent }) {
    const index = turn.blocks.indexOf(block);
    return /* @__PURE__ */ jsxRuntime.jsx(
      Renderer,
      {
        spec: block,
        seamless: true,
        onAction: (action, value) => {
          const event = toEvent(turn.id, action, value, index);
          if (event) onEvent(event);
        }
      }
    );
  }
  AnswerBlock.displayName = `Answer(${kind})`;
  return AnswerBlock;
}
function askBlock(kind) {
  const Renderer = blocks.BLOCK_RENDERERS[kind];
  function AskBlock({ turn, options, onEvent }) {
    return /* @__PURE__ */ jsxRuntime.jsx(
      Renderer,
      {
        spec: options,
        state: turn.state,
        value: turn.value,
        id: turn.id,
        seamless: true,
        onAction: (action, value) => {
          const event = toEvent(turn.id, action, value, -1);
          if (event) onEvent(event);
        }
      }
    );
  }
  AskBlock.displayName = `Ask(${kind})`;
  return AskBlock;
}
function NarrativeAnswer({ block, turn }) {
  const [active, setActive] = useCiteFocus(turn.id, block.active);
  const writing = turn.state === "running" && turn.blocks[turn.blocks.length - 1] === block;
  return /* @__PURE__ */ jsxRuntime.jsx(
    blocks.NarrativeBlock,
    {
      spec: block,
      active,
      onActiveChange: setActive,
      trailing: writing ? /* @__PURE__ */ jsxRuntime.jsx(ChatSessionCaret, {}) : null
    }
  );
}
function CitationsAnswer({ block, turn }) {
  const [active] = useCiteFocus(turn.id, block.active);
  return /* @__PURE__ */ jsxRuntime.jsx(blocks.CitationsBlock, { spec: block, active });
}
function ScopeAnswer({ block, turn, onEvent }) {
  const fromEnvelope = !turn.blocks.includes(block);
  const fixed = fromEnvelope && turn.envelope?.freshness ? [block.parts.length - 1] : void 0;
  return /* @__PURE__ */ jsxRuntime.jsx(
    blocks.ScopeBlock,
    {
      spec: block,
      fixed,
      onAction: (action, value) => {
        const event = toEvent(turn.id, action, value, -1);
        if (event) onEvent(event);
      }
    }
  );
}
var ProposalBody = answerBlock("proposal");
function ProposalAnswer(props) {
  return /* @__PURE__ */ jsxRuntime.jsx(EmissionCard, { kind: "proposal", title: props.block.title, citation: props.block.done?.at, children: /* @__PURE__ */ jsxRuntime.jsx(EmissionBody, { children: /* @__PURE__ */ jsxRuntime.jsx(ProposalBody, { ...props }) }) });
}
var ANSWER_WRAPPERS = {
  narrative: NarrativeAnswer,
  citations: CitationsAnswer,
  scope: ScopeAnswer,
  proposal: ProposalAnswer
};
var ANSWER_RENDERERS = Object.fromEntries(
  blocks.ANSWER_KINDS.map((kind) => [kind, blocks.BLOCK_RENDERERS[kind] ? ANSWER_WRAPPERS[kind] ?? answerBlock(kind) : null])
);
var ASK_RENDERERS = Object.fromEntries(
  blocks.ASK_KINDS.map((kind) => [kind, blocks.BLOCK_RENDERERS[kind] ? askBlock(kind) : null])
);

// src/conversations/registry.ts
var BUILT_IN_ASKS = ASK_RENDERERS;
var BUILT_IN_BLOCKS = ANSWER_RENDERERS;
var BUILT_IN_ASK_TRAITS = {
  suggestions: { frame: "none" },
  confirm: { kind: "confirm" },
  approval: { kind: "proposal" }
};
var BUILT_IN_BLOCK_TRAITS = {
  proposal: { placement: "own" }
};
function resolveRegistry(extra) {
  const askTraits = { ...BUILT_IN_ASK_TRAITS, ...extra?.askTraits };
  const blockTraits = { ...BUILT_IN_BLOCK_TRAITS, ...extra?.blockTraits };
  return {
    asks: { ...BUILT_IN_ASKS, ...extra?.asks },
    blocks: { ...BUILT_IN_BLOCKS, ...extra?.blocks },
    askTraits: (kind) => ({ frame: "card", ...askTraits[kind] }),
    blockTraits: (kind) => ({ placement: "card", ...blockTraits[kind] })
  };
}
var PatchError = class extends Error {
};
function onTurn(spec, id, fn) {
  const index = spec.turns.findIndex((t) => t.id === id);
  if (index < 0) throw new PatchError(`No turn "${id}" in conversation "${spec.id}".`);
  const turns = spec.turns.slice();
  turns[index] = fn(turns[index]);
  return { ...spec, turns };
}
function asAnswer(turn, op) {
  if (turn.role !== "assistant" || turn.kind !== "answer") {
    throw new PatchError(`"${op}" applies to an answer; turn "${turn.id}" is not one.`);
  }
  return turn;
}
function onStep(answer, id, op, fn) {
  const trace = answer.trace ?? [];
  const at = trace.findIndex((s) => s.id === id);
  if (at < 0) throw new PatchError(`"${op}": no step "${id}" on turn "${answer.id}".`);
  return { ...answer, trace: trace.map((s, i) => i === at ? fn(s) : s) };
}
function patchBlock(answer, op, index, patch) {
  const at = index ?? answer.blocks.length - 1;
  const block = answer.blocks[at];
  if (!block) throw new PatchError(`"${op}": turn "${answer.id}" has no block ${at}.`);
  const blocks$1 = answer.blocks.slice();
  try {
    blocks$1[at] = blocks.applyBlockPatch(block, patch);
  } catch (error) {
    if (error instanceof blocks.BlockPatchError) {
      throw new PatchError(`"${op}": block ${at} on turn "${answer.id}": ${error.message}`);
    }
    throw error;
  }
  return { ...answer, blocks: blocks$1 };
}
function applyPatch(spec, patch) {
  switch (patch.op) {
    case "add-turn":
      if (spec.turns.some((t) => t.id === patch.turn.id)) {
        throw new PatchError(`Turn "${patch.turn.id}" already exists.`);
      }
      return { ...spec, turns: [...spec.turns, patch.turn] };
    case "set-state":
      return onTurn(spec, patch.turn, (turn) => {
        if (turn.role !== "assistant") throw new PatchError(`Turn "${turn.id}" has no state.`);
        if (turn.kind === "ask") {
          return {
            ...turn,
            state: patch.state,
            ...patch.value !== void 0 ? { value: patch.value } : {}
          };
        }
        return { ...turn, state: patch.state };
      });
    case "add-block":
      return onTurn(spec, patch.turn, (turn) => {
        const answer = asAnswer(turn, patch.op);
        return { ...answer, blocks: [...answer.blocks, patch.block] };
      });
    case "patch-block":
      return onTurn(spec, patch.turn, (turn) => patchBlock(asAnswer(turn, patch.op), patch.op, patch.block, patch.patch));
    case "update-block":
      return onTurn(
        spec,
        patch.turn,
        (turn) => patchBlock(asAnswer(turn, patch.op), patch.op, patch.block, { op: "set", fields: patch.fields })
      );
    case "append-text":
      return onTurn(
        spec,
        patch.turn,
        (turn) => patchBlock(asAnswer(turn, patch.op), patch.op, patch.block, { op: "append", at: [patch.field ?? "text"], text: patch.text })
      );
    case "add-trace-step":
      return onTurn(spec, patch.turn, (turn) => {
        const answer = asAnswer(turn, patch.op);
        const trace = answer.trace ?? [];
        const at = patch.step.id ? trace.findIndex((s) => s.id === patch.step.id) : -1;
        const next = at >= 0 ? trace.map((s, i) => i === at ? patch.step : s) : [...trace, patch.step];
        return { ...answer, trace: next };
      });
    case "update-trace-step":
      return onTurn(
        spec,
        patch.turn,
        (turn) => onStep(asAnswer(turn, patch.op), patch.step, patch.op, (s) => ({ ...s, ...patch.fields, id: s.id }))
      );
    case "append-thinking":
      return onTurn(
        spec,
        patch.turn,
        (turn) => onStep(asAnswer(turn, patch.op), patch.step, patch.op, (s) => ({
          ...s,
          thinking: (s.thinking ?? "") + patch.text
        }))
      );
    case "update-turn":
      return onTurn(spec, patch.turn, (turn) => ({ ...turn, ...patch.fields, id: turn.id }));
    case "set-records": {
      const models = spec.access?.models ?? [];
      if (!spec.access || !models.some((m) => m.id === patch.model)) {
        throw new PatchError(`"set-records": no model "${patch.model}" in conversation "${spec.id}".`);
      }
      return {
        ...spec,
        access: {
          ...spec.access,
          models: models.map((m) => m.id === patch.model ? { ...m, records: patch.records } : m)
        }
      };
    }
    case "update-spec":
      return { ...spec, ...patch.fields, id: spec.id, turns: spec.turns };
  }
}
function applyPatches(spec, patches) {
  return patches.reduce(applyPatch, spec);
}
var patchesOf = (source) => blocks.patchesOf(source);
var fromNdjson = (input) => blocks.fromNdjson(input);
var fromEventSource = (source, options) => blocks.fromEventSource(source, options);
var playScript = (script, options) => blocks.playScript(script, options);
var offsetScript = (script, ms) => blocks.offsetScript(script, ms);
function deltas(text, by) {
  if (by === "char") return text.match(/[\s\S]{1,3}/g) ?? [];
  return text.match(/\S+\s*|\s+/g) ?? [];
}
function textDeltas(turn, text, { from = 0, every = 40, by = "word", block, field } = {}) {
  return deltas(text, by).map((piece, i) => ({
    at: from + i * every,
    patch: {
      op: "append-text",
      turn,
      text: piece,
      ...block === void 0 ? {} : { block },
      ...field === void 0 ? {} : { field }
    }
  }));
}
function thinkingDeltas(turn, step, text, { from = 0, every = 40, by = "word" } = {}) {
  return deltas(text, by).map((piece, i) => ({
    at: from + i * every,
    patch: { op: "append-thinking", turn, step, text: piece }
  }));
}
var LIVE_STEP = /* @__PURE__ */ new Set(["running", "retrying"]);
var isLive = (turn) => turn.state === "running";
function isRunning(spec) {
  return spec.turns.some((t) => t.role === "assistant" && t.kind === "answer" && isLive(t));
}
function stopPatches(spec, now = Date.now()) {
  const patches = [];
  for (const turn of spec.turns) {
    if (turn.role !== "assistant" || turn.kind !== "answer" || !isLive(turn)) continue;
    for (const step of turn.trace ?? []) {
      if (!step.id || !LIVE_STEP.has(step.state)) continue;
      const started2 = step.startedAt ? Date.parse(step.startedAt) : NaN;
      patches.push({
        op: "update-trace-step",
        turn: turn.id,
        step: step.id,
        fields: {
          state: "stopped",
          thinking: void 0,
          ...Number.isNaN(started2) ? {} : { duration: now - started2 }
        }
      });
    }
    const started = turn.startedAt ? Date.parse(turn.startedAt) : NaN;
    patches.push({
      op: "update-turn",
      turn: turn.id,
      fields: {
        at: new Date(now).toISOString(),
        ...Number.isNaN(started) ? {} : { duration: now - started }
      }
    });
    patches.push({ op: "set-state", turn: turn.id, state: "stopped" });
  }
  return patches;
}
var ChatSessionContext = React2__namespace.createContext(null);
function useChatSessionContext() {
  const value = React2__namespace.useContext(ChatSessionContext);
  if (!value) throw new Error("A ChatSession part was rendered outside <ChatSession>.");
  return value;
}
var DEFAULT_ICONS = {
  session: "\u25C7",
  send: "\u2191",
  stop: "\u25A0",
  attach: "+",
  close: "\xD7",
  retry: "\u21BB",
  copy: "\u29C9",
  steps: "\u2261",
  history: "\u27F2",
  newChat: "+",
  report: "\u25A4",
  rateUp: "+1",
  rateDown: "\u22121"
};
function useViewState() {
  const [steps, setSteps] = React2__namespace.useState({});
  const [records, setRecords] = React2__namespace.useState({});
  const [ratings, setRatings] = React2__namespace.useState({});
  const [reports, setReports] = React2__namespace.useState({});
  const stepsOpen = React2__namespace.useCallback((turnId, live) => steps[turnId] ?? live, [steps]);
  const toggleSteps = React2__namespace.useCallback((turnId, open) => {
    setSteps((prev) => ({ ...prev, [turnId]: open ?? !(prev[turnId] ?? false) }));
    setRecords((prev) => Object.fromEntries(Object.entries(prev).filter(([key]) => !key.startsWith(`${turnId}/`))));
  }, []);
  const recordOpen = React2__namespace.useCallback(
    (turnId, stepId) => records[`${turnId}/${stepId}`],
    [records]
  );
  const toggleRecord = React2__namespace.useCallback((turnId, stepId, open) => {
    const key = `${turnId}/${stepId}`;
    setRecords((prev) => ({ ...prev, [key]: open ?? !prev[key] }));
  }, []);
  const reportOpen = React2__namespace.useCallback((turnId) => !!reports[turnId], [reports]);
  const toggleReport = React2__namespace.useCallback(
    (turnId, open) => setReports((prev) => ({ ...prev, [turnId]: open ?? !prev[turnId] })),
    []
  );
  const rating = React2__namespace.useCallback((turnId) => ratings[turnId], [ratings]);
  const setRating = React2__namespace.useCallback(
    (turnId, value) => setRatings((prev) => ({ ...prev, [turnId]: value })),
    []
  );
  return { stepsOpen, toggleSteps, recordOpen, toggleRecord, reportOpen, toggleReport, rating, setRating };
}
function useClock(fixed, live, every = 250) {
  const [now, setNow] = React2__namespace.useState(() => fixed ?? Date.now());
  React2__namespace.useEffect(() => {
    if (fixed !== void 0 || !live) return;
    const timer = setInterval(() => setNow(Date.now()), every);
    return () => clearInterval(timer);
  }, [fixed, live, every]);
  return fixed ?? now;
}

// src/styles/base/format.ts
function formatDuration(ms, { spaced = false } = {}) {
  const gap = spaced ? " " : "";
  if (!Number.isFinite(ms) || ms < 0) return `0${gap}ms`;
  if (ms < 1e3) return `${Math.round(ms)}${gap}ms`;
  if (ms < 6e4) return `${(ms / 1e3).toFixed(1)}${gap}s`;
  const pair = (big, bigUnit, small, smallUnit) => small ? `${big}${gap}${bigUnit} ${small}${gap}${smallUnit}` : `${big}${gap}${bigUnit}`;
  if (ms < 36e5) return pair(Math.floor(ms / 6e4), "m", Math.round(ms % 6e4 / 1e3), "s");
  return pair(Math.floor(ms / 36e5), "h", Math.round(ms % 36e5 / 6e4), "m");
}
function elapsedSince(iso, now) {
  if (!iso) return void 0;
  const then = Date.parse(iso);
  return Number.isNaN(then) ? void 0 : Math.max(0, now - then);
}
function clockTime(iso) {
  if (!iso) return void 0;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return void 0;
  return date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false });
}

// src/styles/base/model.ts
function exchangesOf(spec) {
  const out = [];
  for (const turn of spec.turns) {
    if (turn.role === "analyst") {
      out.push({ id: turn.id, prompt: turn, replies: [] });
      continue;
    }
    if (turn.role === "note") {
      out.push({ id: turn.id, note: turn, replies: [] });
      continue;
    }
    const last = out[out.length - 1];
    if (last) last.replies.push(turn);
    else out.push({ id: turn.id, replies: [turn] });
  }
  return out;
}
var isAnswer = (turn) => turn.role === "assistant" && turn.kind === "answer";
var isAsk = (turn) => turn.role === "assistant" && turn.kind === "ask";
var ACTIVE = /* @__PURE__ */ new Set(["running", "retrying", "waiting"]);
function currentStep(answer) {
  return answer.trace?.find((s) => ACTIVE.has(s.state));
}
function stepTime(step, now) {
  if (step.state === "running" || step.state === "retrying") return elapsedSince(step.startedAt, now);
  return step.duration;
}
function answerTime(answer, now) {
  if (isLive(answer)) return elapsedSince(answer.startedAt, now);
  if (answer.duration !== void 0) return answer.duration;
  if (answer.startedAt && answer.at) {
    const span = Date.parse(answer.at) - Date.parse(answer.startedAt);
    if (!Number.isNaN(span)) return span;
  }
  const steps = answer.trace ?? [];
  return steps.some((s) => s.duration !== void 0) ? steps.reduce((sum, s) => sum + (s.duration ?? 0), 0) : void 0;
}
function runOutcome(answer) {
  if (answer.state === "error") return "failed";
  if (answer.state === "stopped") return "stopped";
  if (isLive(answer)) return answer.trace?.some((s) => s.state === "waiting") ? "waiting" : "live";
  return "done";
}
function exchangeState(exchange, blocks = () => true) {
  let waiting = false;
  for (const reply of exchange.replies) {
    if (isAsk(reply) && reply.state === "pending" && blocks(reply)) waiting = true;
    if (isAnswer(reply)) {
      const outcome = runOutcome(reply);
      if (outcome === "live") return "running";
      if (outcome === "waiting") waiting = true;
    }
  }
  return waiting ? "waiting" : "settled";
}
function threadCounts(spec, blocks) {
  let running = 0;
  let waiting = 0;
  let steps = 0;
  for (const exchange of exchangesOf(spec)) {
    const state = exchangeState(exchange, blocks);
    if (state === "running") running++;
    if (state === "waiting") waiting++;
    for (const reply of exchange.replies) if (isAnswer(reply)) steps += reply.trace?.length ?? 0;
  }
  return { running, waiting, steps };
}
function plainText(answer) {
  return answer.blocks.map((b) => b.text).filter((t) => typeof t === "string" && t.length > 0).join("\n\n").replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[(\d+)\]/g, "");
}
var turnDomId = (spec, turnId) => `chat-${spec.id}-${turnId}`;
var HEADER_BUTTON = "inline-flex size-7 shrink-0 items-center justify-center rounded-control text-muted-foreground hover:bg-accent hover:text-foreground";
function SessionHeader({ onClose, className }) {
  const ctx = useChatSessionContext();
  const access = ctx.spec.access;
  const world = access?.kind === "world" && !access.world ? access.label : void 0;
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "header",
    {
      className: ui.cn(
        "flex h-10 shrink-0 items-center gap-2 border-b border-border pr-3 pl-3 @md:pl-6",
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntime.jsx("span", { "aria-hidden": true, className: "inline-flex shrink-0 [&_svg]:size-3.5", children: ctx.icons.session }),
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "min-w-0 truncate font-semibold", children: ctx.spec.title }),
        world ? /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "hidden shrink-0 text-sm text-muted-foreground @md:inline", children: [
          "World \xB7 ",
          world
        ] }) : null,
        /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "ml-auto flex shrink-0 items-center gap-0.5", children: [
          ctx.canHistory ? /* @__PURE__ */ jsxRuntime.jsx(
            "button",
            {
              type: "button",
              onClick: () => ctx.emit({ type: "history" }),
              "aria-label": "History",
              title: "History",
              className: HEADER_BUTTON,
              children: ctx.icons.history
            }
          ) : null,
          ctx.canNew ? /* @__PURE__ */ jsxRuntime.jsx(
            "button",
            {
              type: "button",
              onClick: () => ctx.emit({ type: "new-conversation" }),
              "aria-label": "New conversation",
              title: "New conversation",
              className: HEADER_BUTTON,
              children: ctx.icons.newChat
            }
          ) : null,
          onClose ? /* @__PURE__ */ jsxRuntime.jsx("button", { type: "button", onClick: onClose, "aria-label": "Close the session", title: "Close", className: HEADER_BUTTON, children: ctx.icons.close }) : null
        ] })
      ]
    }
  );
}
var SETTLED_RATEABLE = /* @__PURE__ */ new Set(["complete", "partial"]);
function AnswerActions({ turn }) {
  const ctx = useChatSessionContext();
  const running = ctx.spec.turns.some((t) => isAnswer(t) && runOutcome(t) === "live");
  const rating = ctx.rating(turn.id) ?? turn.rating;
  const text = plainText(turn);
  const rate = (value) => {
    const next = rating === value ? 0 : value;
    ctx.rate(turn.id, next);
    ctx.emit({ type: "rate", turn: turn.id, value: next });
  };
  const built = {
    retry: () => [
      {
        icon: ctx.icons.retry,
        label: "Run again",
        disabled: running,
        onClick: () => ctx.emit({ type: "retry", turn: turn.id })
      }
    ],
    copy: () => text ? [
      {
        icon: ctx.icons.copy,
        label: "Copy",
        onClick: () => {
          void navigator.clipboard?.writeText(text);
          ctx.emit({ type: "copy", turn: turn.id, text });
        }
      }
    ] : [],
    steps: () => {
      if (!turn.trace?.length) return [];
      const open = ctx.stepsOpen(turn.id, false);
      return [{ icon: ctx.icons.steps, label: "Open every step", active: open, onClick: () => ctx.setSteps(turn.id, !open) }];
    },
    report: () => {
      if (!turn.report && !(ctx.opensRuns && turn.trace?.length)) return [];
      const open = ctx.reportOpen(turn.id);
      return [
        {
          icon: ctx.icons.report,
          label: "Run report",
          active: open,
          onClick: () => {
            if (turn.report) ctx.toggleReport(turn.id, !open);
            if (ctx.opensRuns) ctx.emit({ type: "open-run", turn: turn.id });
          }
        }
      ];
    },
    rate: () => SETTLED_RATEABLE.has(turn.state) ? [
      {
        icon: ctx.icons.rateUp,
        label: "Good answer",
        active: rating === 1,
        activeClassName: "text-success hover:text-success",
        onClick: () => rate(1)
      },
      {
        icon: ctx.icons.rateDown,
        label: "Not what I wanted",
        active: rating === -1,
        activeClassName: "text-destructive hover:text-destructive",
        onClick: () => rate(-1)
      }
    ] : []
  };
  const actions = ctx.actions.flatMap(
    (a) => typeof a === "string" ? built[a]() : !a.states || a.states.includes(turn.state) ? [
      {
        icon: a.icon,
        label: a.label,
        hover: a.reveal === "hover",
        onClick: () => ctx.emit({ type: "action", turn: turn.id, action: a.id })
      }
    ] : []
  );
  if (!actions.length) return null;
  return /* @__PURE__ */ jsxRuntime.jsx("span", { className: "ml-auto flex shrink-0 items-center gap-2", children: actions.map((a) => /* @__PURE__ */ jsxRuntime.jsx(
    "button",
    {
      type: "button",
      "aria-label": a.label,
      title: a.label,
      "aria-pressed": a.active === void 0 ? void 0 : a.active,
      disabled: a.disabled,
      onClick: a.onClick,
      className: ui.cn(
        "inline-flex size-7 items-center justify-center rounded-control border text-foreground disabled:opacity-50 [&_svg]:size-[15px]",
        a.active ? ui.cn("border-primary bg-secondary", a.activeClassName) : "border-border hover:bg-accent",
        // Takes no room until its answer is hovered or focused: put it first, and the others never move.
        a.hover && "hidden group-hover/answer:inline-flex group-focus-within/answer:inline-flex"
      ),
      children: a.icon
    },
    a.label
  )) });
}
function useStopKey(running, stop) {
  React2__namespace.useEffect(() => {
    if (!running) return;
    const onKey = (e) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      e.preventDefault();
      stop();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [running, stop]);
}

// src/styles/types.ts
var DEFAULT_ANSWER_ACTIONS = ["retry", "copy", "steps", "report", "rate"];
function Answered(props) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "svg",
    {
      "aria-hidden": "true",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2.5,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      ...props,
      children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M20 6 9 17l-5-5" })
    }
  );
}
var ClarifyCardGroup = React2__namespace.forwardRef(
  ({
    state = "pending",
    kind = "questions",
    step,
    questions,
    answers: given,
    onSubmit,
    typePlaceholder = "Or type your own",
    collapsible = true,
    defaultOpen = false,
    className,
    ...props
  }, ref) => {
    const settled = state !== "pending";
    const [answers, setAnswers] = React2__namespace.useState(given ?? {});
    const isAnswered = (q) => !!answers[q.name]?.trim();
    const [active, setActive] = React2__namespace.useState(
      () => (questions.find((q) => !given?.[q.name]) ?? questions[0])?.name ?? ""
    );
    if (settled) {
      return /* @__PURE__ */ jsxRuntime.jsx(
        ui.ClarifyCard,
        {
          ref,
          variant: "inline",
          state,
          kind,
          step,
          collapsible,
          defaultOpen,
          className,
          questions: questions.map((q) => {
            const a = given?.[q.name];
            const picked = q.options?.some((o) => o.value === a);
            return { ...q, value: picked ? a : void 0, answer: picked ? void 0 : a };
          }),
          ...props
        }
      );
    }
    const index = Math.max(
      0,
      questions.findIndex((q) => q.name === active)
    );
    const current = questions[index];
    const answeredCount = questions.filter(isAnswered).length;
    const ready = questions.every((q) => q.required === false || isAnswered(q));
    const last = index === questions.length - 1;
    const answer = (name, value, advance) => {
      const next = { ...answers, [name]: value };
      setAnswers(next);
      if (!advance) return;
      const after = [...questions.slice(index + 1), ...questions.slice(0, index)];
      const open = after.find((q) => !next[q.name]?.trim());
      if (open) setActive(open.name);
    };
    const tabs = questions.map((q, i) => ({
      key: q.name,
      name: typeof q.title === "string" ? q.title : `Question ${i + 1}`,
      label: q.title ?? `Q${i + 1}`,
      icon: isAnswered(q) ? Answered : void 0,
      iconClassName: "size-3 text-primary"
    }));
    const typed = current ? !current.options?.some((o) => o.value === answers[current.name]) : false;
    return /* @__PURE__ */ jsxRuntime.jsxs(
      "div",
      {
        ref,
        "data-state": state,
        className: ui.cn("flex min-w-0 flex-col gap-2", className),
        ...props,
        children: [
          /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex min-w-0 items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntime.jsx("span", { className: "shrink-0 font-medium first-letter:uppercase", children: kind }),
            /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "min-w-0 truncate text-muted-foreground first-letter:uppercase", children: [
              step != null ? /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
                step,
                " \xB7 "
              ] }) : null,
              answeredCount,
              " of ",
              questions.length,
              " answered"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntime.jsx(
            ui.NavItems,
            {
              items: tabs,
              selectionMode: "tabs",
              variant: "underline",
              overflow: true,
              activeKey: current?.name,
              onActiveChange: setActive,
              className: "border-b border-border"
            }
          ),
          current ? /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            current.question != null ? /* @__PURE__ */ jsxRuntime.jsx("p", { className: "font-medium", children: current.question }) : null,
            /* @__PURE__ */ jsxRuntime.jsx(ui.Questionnaire, { onSubmit: (e) => e.preventDefault(), children: /* @__PURE__ */ jsxRuntime.jsxs(ui.QuestionnaireItem, { name: current.name, children: [
              current.options?.length ? /* @__PURE__ */ jsxRuntime.jsx(ui.QuestionnaireChoices, { children: current.options.map((o) => {
                const checked = answers[current.name] === o.value;
                return /* @__PURE__ */ jsxRuntime.jsxs(
                  ui.QuestionnaireChoice,
                  {
                    value: o.value,
                    detail: o.detail,
                    disabled: o.disabled,
                    checked,
                    onChange: () => answer(current.name, o.value, true),
                    className: "border-transparent",
                    children: [
                      /* @__PURE__ */ jsxRuntime.jsx(ui.QuestionnaireChoiceTitle, { children: o.label }),
                      o.description != null ? /* @__PURE__ */ jsxRuntime.jsx(ui.QuestionnaireChoiceDescription, { children: o.description }) : null
                    ]
                  },
                  o.value
                );
              }) }) : null,
              /* @__PURE__ */ jsxRuntime.jsx(
                ui.QuestionnaireInput,
                {
                  "aria-label": `${typeof current.title === "string" ? current.title : "Answer"} \u2014 your own words`,
                  placeholder: current.options?.length ? typePlaceholder : "Type your answer",
                  value: typed ? answers[current.name] ?? "" : "",
                  onChange: (e) => answer(current.name, e.currentTarget.value, false)
                }
              )
            ] }) })
          ] }) : null,
          /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              ui.Button,
              {
                size: "xs",
                variant: "ghost",
                disabled: index === 0,
                onClick: () => setActive(questions[index - 1]?.name ?? active),
                children: "Back"
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx("span", { className: "flex-1" }),
            !last ? /* @__PURE__ */ jsxRuntime.jsx(ui.Button, { size: "xs", variant: "outline", onClick: () => setActive(questions[index + 1]?.name ?? active), children: "Next" }) : null,
            /* @__PURE__ */ jsxRuntime.jsx(ui.Button, { size: "xs", disabled: !ready, onClick: () => onSubmit?.(answers), children: "Submit" })
          ] })
        ]
      }
    );
  }
);
ClarifyCardGroup.displayName = "ClarifyCardGroup";
var ClarifyCard2 = ui.ClarifyCard;
var ClarifyFootnote = ui.ClarifyFootnote;
var ClarifyActions = ui.ClarifyActions;

// src/conversations/relative-time.ts
function relativeTime(iso, now) {
  const then = Date.parse(iso);
  if (Number.isNaN(then)) return void 0;
  const minutes = Math.floor((now - then) / 6e4);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  return new Date(then).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

// src/grammar/stages.ts
var STAGES = [
  { id: "frame", name: "Frame" },
  { id: "scope", name: "Scope" },
  { id: "check", name: "Check data" },
  { id: "analyse", name: "Analyse" },
  { id: "explain", name: "Explain" },
  { id: "act", name: "Act" },
  { id: "monitor", name: "Monitor" }
];

// src/grammar/patterns.ts
var PATTERNS = [
  { id: "snapshot", name: "KPI snapshot", blocks: ["grid", "timeseries", "narrative", "scope"] },
  { id: "bridge", name: "Change explanation", blocks: ["narrative", "waterfall", "ranked", "citations"] },
  { id: "comparison", name: "Comparison", blocks: ["bars", "table", "caveat"] },
  { id: "ranking", name: "Ranked list", blocks: ["ranked", "table"] },
  { id: "profile", name: "Segment profile", blocks: ["table", "bars", "narrative"] },
  { id: "cohort", name: "Cohort matrix", blocks: ["matrix", "narrative"] },
  { id: "forecast", name: "Forecast", blocks: ["timeseries", "record", "caveat"] },
  { id: "anomaly", name: "Anomaly report", blocks: ["timeseries", "timeline", "ranked"] },
  { id: "drivers", name: "Driver ranking", blocks: ["ranked", "narrative", "caveat"] },
  { id: "readout", name: "Experiment readout", blocks: ["metric", "record", "caveat", "proposal"] },
  { id: "scenariot", name: "Scenario table", blocks: ["record", "table", "ranked"] },
  { id: "funnelv", name: "Funnel", blocks: ["funnel", "table"] },
  { id: "spread", name: "Distribution", blocks: ["histogram", "table"] },
  { id: "quality", name: "Quality report", blocks: ["checks", "table", "files"] },
  { id: "e360", name: "Entity 360", blocks: ["record", "timeline", "table"] },
  { id: "relmap", name: "Relationship map", blocks: ["subgraph", "ranked"] },
  { id: "memo", name: "Findings memo", blocks: ["narrative", "citations", "caveat"] },
  { id: "recommend", name: "Recommendation", blocks: ["table", "ranked", "proposal"] },
  { id: "delivery", name: "Scheduled delivery", blocks: ["files", "proposal", "record"] },
  { id: "shortlist", name: "Candidate shortlist", blocks: ["attr", "histogram", "caveat", "proposal"] },
  { id: "significance", name: "Significance test", blocks: ["test", "box", "evidence", "caveat"] },
  { id: "effects", name: "Effect estimates", blocks: ["coef", "forest", "method", "caveat"] },
  { id: "association", name: "Association", blocks: ["correlation", "scatter", "caveat"] },
  { id: "spc", name: "Control report", blocks: ["control", "pareto", "decomposition"] },
  { id: "timeto", name: "Time to event", blocks: ["survival", "quantiles", "dumbbell", "caveat"] },
  { id: "modelcheck", name: "Model check", blocks: ["modeleval", "profile", "pivot", "tornado"] }
];

// src/grammar/asks.ts
var ASK_INTENTS = [
  { id: "clarify", name: "Clarify what was meant", stage: "frame", kind: "single" },
  { id: "measure", name: "Choose the measure", stage: "frame", kind: "single" },
  { id: "definition", name: "Confirm a definition", stage: "frame", kind: "confirm" },
  { id: "hunch", name: "Share a hunch", stage: "frame", kind: "long" },
  { id: "window", name: "Time window", stage: "scope", kind: "period" },
  { id: "baseline", name: "Compare against", stage: "scope", kind: "single" },
  { id: "filter", name: "Filter and segment", stage: "scope", kind: "multi" },
  { id: "granularity", name: "Granularity", stage: "scope", kind: "quick" },
  { id: "entities", name: "Pick entities", stage: "scope", kind: "entity" },
  { id: "threshold", name: "Set a threshold", stage: "scope", kind: "number" },
  { id: "ambiguity", name: "Resolve ambiguity", stage: "check", kind: "single" },
  { id: "dataissue", name: "Handle a data issue", stage: "check", kind: "single" },
  { id: "cost", name: "Approve an expensive run", stage: "check", kind: "confirm" },
  { id: "method", name: "Choose a method", stage: "analyse", kind: "single" },
  { id: "assumptions", name: "Confirm assumptions", stage: "analyse", kind: "multi" },
  { id: "confidence", name: "Confidence level", stage: "analyse", kind: "quick" },
  { id: "objectives", name: "Weigh objectives", stage: "analyse", kind: "weights" },
  { id: "scenario", name: "Scenario inputs", stage: "analyse", kind: "form" },
  { id: "format", name: "Choose the output", stage: "explain", kind: "quick" },
  { id: "rate", name: "Rate the answer", stage: "explain", kind: "scale" },
  { id: "next", name: "Suggest what's next", stage: "explain", kind: "suggestions" },
  { id: "approve", name: "Approve an action", stage: "act", kind: "approval" },
  { id: "schedule", name: "Schedule and share", stage: "monitor", kind: "multistep" },
  { id: "reading", name: "Check my reading", stage: "frame", kind: "interpretation" },
  { id: "fork", name: "Pick a reading", stage: "frame", kind: "fork" },
  { id: "range", name: "Set a range", stage: "scope", kind: "range" },
  { id: "model", name: "Specify the model", stage: "analyse", kind: "modelspec" },
  { id: "plan", name: "Review the plan", stage: "analyse", kind: "plan" },
  { id: "hypothesis", name: "State the hypothesis", stage: "analyse", kind: "hypothesis" }
];

// src/grammar/answers.ts
var ANSWER_INTENTS = [
  { id: "say", name: "Say it in words", kinds: ["narrative", "markdown"] },
  { id: "figure", name: "One number, or a few", kinds: ["metric", "grid"] },
  { id: "trend", name: "Change over time", kinds: ["timeseries", "control"] },
  { id: "compare", name: "Groups side by side", kinds: ["bars", "dumbbell", "matrix", "funnel"] },
  { id: "rank", name: "Leaders and laggards", kinds: ["ranked", "pareto", "tornado"] },
  { id: "explain-change", name: "What moved the total", kinds: ["waterfall", "decomposition"] },
  { id: "records", name: "Rows, or one entity", kinds: ["table", "record", "attr", "pivot", "profile", "filters"] },
  { id: "sequence", name: "What happened when", kinds: ["timeline", "heatstrip"] },
  { id: "spread", name: "The shape of the values", kinds: ["histogram", "box", "quantiles", "survival"] },
  { id: "relate", name: "How things connect", kinds: ["scatter", "correlation", "subgraph"] },
  { id: "stats", name: "Test and model results", kinds: ["test", "coef", "forest", "evidence", "modeleval"] },
  { id: "trust", name: "Method, sources, scope and limits", kinds: ["method", "citations", "scope", "caveat", "cannot", "alert", "checks"] },
  { id: "act", name: "A proposed action, or a file", kinds: ["proposal", "files"] },
  { id: "run.steps", name: "What the run did, in order", kinds: ["trace", "gantt"] },
  { id: "run.activity", name: "Which layers were busy", kinds: ["activity"] }
];

// src/grammar/flows.ts
var FLOWS = [
  { id: "kpi", name: "KPI check", template: "How is {measure} tracking against {baseline}?", stages: ["frame", "scope", "analyse", "explain"], asks: ["measure", "window", "baseline"], pattern: "snapshot" },
  { id: "diagnose", name: "Root cause", template: "Why did {measure} change in {period}?", stages: ["frame", "scope", "check", "analyse", "explain", "act"], asks: ["measure", "window", "baseline", "hunch"], pattern: "bridge" },
  { id: "compare", name: "Comparison & benchmark", template: "How does {A} compare with {B} on {measures}?", stages: ["frame", "scope", "analyse", "explain"], asks: ["entities", "measure", "confidence"], pattern: "comparison" },
  { id: "rank", name: "Top-N ranking", template: "Which {entities} lead or lag on {measure}?", stages: ["frame", "scope", "analyse", "explain", "act"], asks: ["measure", "filter", "threshold"], pattern: "ranking" },
  { id: "segment", name: "Segmentation", template: "What groups exist within {population}, and how do they differ?", stages: ["frame", "scope", "analyse", "explain"], asks: ["filter", "method", "assumptions"], pattern: "profile" },
  { id: "cohort", name: "Cohort & retention", template: "How do {cohorts} behave over time?", stages: ["frame", "scope", "analyse", "explain"], asks: ["definition", "window", "granularity"], pattern: "cohort" },
  { id: "forecast", name: "Trend & forecast", template: "Where is {measure} heading?", stages: ["frame", "scope", "analyse", "explain", "monitor"], asks: ["window", "granularity", "method", "assumptions"], pattern: "forecast" },
  { id: "anomaly", name: "Anomaly & monitoring", template: "Tell me when {measure} behaves unusually.", stages: ["scope", "analyse", "act", "monitor"], asks: ["measure", "threshold", "approve", "schedule"], pattern: "anomaly" },
  { id: "drivers", name: "Driver analysis", template: "What moves {measure}?", stages: ["frame", "analyse", "explain"], asks: ["measure", "method", "assumptions"], pattern: "drivers" },
  { id: "experiment", name: "Experiment readout", template: "Did {change} work?", stages: ["frame", "check", "analyse", "explain", "act"], asks: ["entities", "definition", "confidence"], pattern: "readout" },
  { id: "scenario", name: "Scenario & what-if", template: "What happens to {outcome} if {input} changes?", stages: ["frame", "scope", "analyse", "explain", "act"], asks: ["scenario", "assumptions"], pattern: "scenariot" },
  { id: "funnel", name: "Funnel & journey", template: "Where do {entities} drop out of {process}?", stages: ["frame", "scope", "analyse", "explain"], asks: ["definition", "window", "filter"], pattern: "funnelv" },
  { id: "distribution", name: "Distribution & outliers", template: "What does the spread of {measure} look like, and what sits outside it?", stages: ["scope", "analyse", "explain"], asks: ["measure", "filter", "threshold"], pattern: "spread" },
  { id: "audit", name: "Data audit & reconciliation", template: "Can I trust {dataset}? Do {A} and {B} agree?", stages: ["check", "analyse", "explain", "act"], asks: ["definition", "dataissue", "cost"], pattern: "quality" },
  { id: "entity", name: "Entity lookup (360)", template: "Tell me everything about {entity}.", stages: ["frame", "check", "explain"], asks: ["ambiguity", "entities"], pattern: "e360" },
  { id: "network", name: "Relationships & networks", template: "How are {entities} connected?", stages: ["frame", "scope", "check", "analyse", "explain"], asks: ["entities", "threshold", "cost"], pattern: "relmap" },
  { id: "qual", name: "Qualitative synthesis", template: "What are people saying about {topic}?", stages: ["frame", "scope", "analyse", "explain"], asks: ["filter", "window", "hunch"], pattern: "memo" },
  { id: "recommend", name: "Recommendation & priority", template: "What should we do about {problem}, and in what order?", stages: ["analyse", "explain", "act"], asks: ["assumptions", "method", "approve"], pattern: "recommend" },
  { id: "report", name: "Report & schedule", template: "Send me {analysis} every {cadence}.", stages: ["explain", "act", "monitor"], asks: ["format", "schedule", "approve"], pattern: "delivery" },
  { id: "combine", name: "Combination design", template: "Which combination of {candidates} best meets {objectives}?", stages: ["frame", "scope", "analyse", "explain", "act"], asks: ["entities", "objectives", "threshold", "assumptions"], pattern: "shortlist" },
  { id: "significance", name: "Significance test", template: "Is the difference in {measure} between {A} and {B} real?", stages: ["frame", "scope", "analyse", "explain"], asks: ["hypothesis", "confidence", "assumptions"], pattern: "significance" },
  { id: "effects", name: "Effect estimation", template: "How much does each {factor} change {outcome}, holding the others fixed?", stages: ["frame", "scope", "analyse", "explain"], asks: ["model", "plan", "assumptions"], pattern: "effects" },
  { id: "association", name: "Correlation & association", template: "Which {measures} move together, and how strongly?", stages: ["frame", "scope", "check", "analyse", "explain"], asks: ["reading", "filter", "range"], pattern: "association" },
  { id: "spc", name: "Process control", template: "Is {process} in control, and what causes most of the defects?", stages: ["scope", "analyse", "explain", "monitor"], asks: ["window", "granularity", "range"], pattern: "spc" },
  { id: "timeto", name: "Time to event", template: "How long until {event}, and does it differ by {group}?", stages: ["frame", "scope", "analyse", "explain"], asks: ["definition", "fork", "window"], pattern: "timeto" },
  { id: "modelcheck", name: "Model check", template: "How well does {model} predict {outcome}, and where does it fail?", stages: ["check", "analyse", "explain", "act"], asks: ["model", "range", "plan"], pattern: "modelcheck" }
];
var STAGE_NAME = new Map(STAGES.map((s) => [s.id, s.name]));
var stageName = (stage) => (STAGE_NAME.get(stage) ?? stage).toLowerCase();
function AskView({ turn, registry, onEvent, now }) {
  const Renderer = registry.asks[turn.ask.kind];
  const traits = registry.askTraits(turn.ask.kind);
  if (Renderer && traits.frame === "none") {
    return /* @__PURE__ */ jsxRuntime.jsx(Renderer, { turn, options: turn.ask, onEvent });
  }
  const time = turn.state === "answered" && turn.answeredAt ? relativeTime(turn.answeredAt, now) : void 0;
  return /* @__PURE__ */ jsxRuntime.jsx(
    ClarifyCard2,
    {
      state: turn.state,
      kind: traits.kind,
      step: stageName(turn.stage),
      waiting: turn.state === "pending" ? turn.waiting : void 0,
      time,
      children: Renderer ? /* @__PURE__ */ jsxRuntime.jsx(Renderer, { turn, options: turn.ask, onEvent }) : /* @__PURE__ */ jsxRuntime.jsx(blocks.Placeholder, { kind: turn.ask.kind, options: turn.ask })
    }
  );
}
var LINES = [[0.6], [0.75], [0.5]];
var CHART = [[1, 110], [0.55, 7]];
var ROWS = [[0.92], [0.74], [0.55], [0.38], [0.4, 7]];
var SHAPE = {
  metric: [[0.45], [0.3, 22], [0.55]],
  grid: [[1, 56]],
  record: [[0.6], [0.75], [0.5], [0.68]],
  table: [[1, 7], [1], [1], [1]],
  attr: [[1, 7], [1], [1], [1]],
  pivot: [[1, 7], [1], [1], [1]],
  coef: [[1, 7], [1], [1], [1]],
  files: [[0.7], [0.55], [0.62]],
  ranked: ROWS,
  timeline: ROWS,
  funnel: ROWS,
  pareto: ROWS,
  tornado: ROWS,
  forest: ROWS,
  dumbbell: ROWS,
  timeseries: CHART,
  bars: CHART,
  waterfall: CHART,
  histogram: CHART,
  matrix: CHART,
  correlation: CHART,
  scatter: CHART,
  box: CHART,
  control: CHART,
  survival: CHART,
  decomposition: CHART,
  modeleval: CHART,
  quantiles: CHART,
  subgraph: CHART
};
function BlockSkeleton({ kind }) {
  const bars = SHAPE[kind] ?? LINES;
  return /* @__PURE__ */ jsxRuntime.jsx("div", { role: "status", "aria-label": "Loading", className: "flex flex-col gap-1.5 py-0.5", children: bars.map(([width, height], i) => /* @__PURE__ */ jsxRuntime.jsx(
    ui.Skeleton,
    {
      style: { width: `${width * 100}%`, height: height ?? 9 }
    },
    i
  )) });
}
function BlockEmpty({
  text,
  suggestions,
  onSuggest
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-2", children: [
    /* @__PURE__ */ jsxRuntime.jsx("p", { className: "m-0 rounded-md border border-dashed border-border px-2 py-3.5 text-center text-sm text-muted-foreground", children: text }),
    suggestions?.length ? /* @__PURE__ */ jsxRuntime.jsx(blocks.SuggestionChips, { items: suggestions, onSelect: onSuggest }) : null
  ] });
}
function BlockCaption({ text, tone }) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "p",
    {
      className: ui.cn(
        "m-0 text-xs",
        tone === "warn" ? "text-warning" : tone === "bad" ? "text-destructive" : "text-muted-foreground"
      ),
      children: text
    }
  );
}
function BlockView({ block, turn, registry, onEvent }) {
  const Renderer = registry.blocks[block.kind];
  const body = block.status === "loading" ? /* @__PURE__ */ jsxRuntime.jsx(BlockSkeleton, { kind: block.kind }) : block.status === "empty" ? /* @__PURE__ */ jsxRuntime.jsx(
    BlockEmpty,
    {
      text: block.emptyText ?? "Nothing to show.",
      suggestions: block.emptySuggestions,
      onSuggest: (text) => onEvent({ type: "prompt", text })
    }
  ) : !Renderer ? /* @__PURE__ */ jsxRuntime.jsx(blocks.Placeholder, { kind: block.kind, options: block }) : /* @__PURE__ */ jsxRuntime.jsx(Renderer, { block, turn, onEvent });
  if (!block.caption || block.status) return body;
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex min-w-0 flex-col gap-1.5", children: [
    body,
    /* @__PURE__ */ jsxRuntime.jsx(BlockCaption, { text: block.caption, tone: block.captionTone })
  ] });
}
function envelopeBlocks(turn) {
  const env = turn.envelope;
  if (!env) return { top: [], bottom: [] };
  const parts = [...env.scope ?? [], ...env.freshness ? [`as of ${env.freshness}`] : []];
  const top = parts.length ? [{ kind: "scope", parts }] : [];
  const bottom = [
    ...env.method ? [{ kind: "method", label: "method", code: env.method }] : [],
    ...(env.caveats ?? []).map((c) => ({ kind: "caveat", label: c.label, text: c.text }))
  ];
  return { top, bottom };
}
function splitBlocks(turn, registry) {
  const { top, bottom } = envelopeBlocks(turn);
  const own = turn.blocks.filter((b) => registry.blockTraits(b.kind).placement === "own");
  const inCard = turn.blocks.filter((b) => registry.blockTraits(b.kind).placement !== "own");
  return { inCard: [...top, ...inCard, ...bottom], own, hasEvidence: inCard.length > 0 };
}
function OutcomeView({
  outcome,
  turn,
  onEvent,
  tone,
  className
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      className: ui.cn(
        "flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1.5 rounded-md border border-border px-2 py-1.5",
        tone === "bad" && "border-destructive/50",
        className
      ),
      children: [
        outcome.text ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "min-w-0 flex-1 text-muted-foreground", children: outcome.text }) : null,
        outcome.actions?.length ? /* @__PURE__ */ jsxRuntime.jsx("div", { className: ui.cn("min-w-0", outcome.text ? "shrink-0" : "flex-1"), children: /* @__PURE__ */ jsxRuntime.jsx(
          blocks.ActionRow,
          {
            actions: outcome.actions,
            onAction: (action) => onEvent({ type: "action", turn: turn.id, action })
          }
        ) }) : null
      ]
    }
  );
}
function SessionAccess({ world, policy, blocked, onAction, className }) {
  if (!world && !policy) return null;
  return /* @__PURE__ */ jsxRuntime.jsxs("p", { className: ui.cn("flex min-w-0 flex-wrap items-center gap-x-1 gap-y-0.5 text-sm text-muted-foreground", className), children: [
    world ? (
      // Each label stays with its chip: a narrow panel breaks the line between the two pairs.
      /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "inline-flex items-center gap-1 whitespace-nowrap", children: [
        "Reads in",
        /* @__PURE__ */ jsxRuntime.jsx(ui.WorldChip, { world, variant: "inline", align: "end", onAction })
      ] })
    ) : null,
    policy ? /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "inline-flex items-center gap-1 whitespace-nowrap", children: [
      world ? "under" : "Under",
      /* @__PURE__ */ jsxRuntime.jsx(ui.PolicyChip, { policy, blocked, variant: "inline", align: "end", onAction })
    ] }) : null
  ] });
}
var DOT = {
  pending: "queued",
  running: "running",
  done: "success",
  failed: "error",
  waiting: "warning",
  retrying: "warning",
  stopped: "error"
};
var LABEL = "text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground";
function stepDescription(step) {
  const detail = step.state === "failed" ? step.error ?? step.detail : step.detail;
  switch (step.state) {
    case "retrying":
      return [`retrying ${step.attempt ?? 2}${step.attempts ? `/${step.attempts}` : ""}`, detail].filter(Boolean).join(" \xB7 ");
    case "waiting":
      return ["needs you", detail].filter(Boolean).join(" \xB7 ");
    case "stopped":
      return "stopped";
    default:
      return detail;
  }
}
function RecordSection({ title, children }) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "grid grid-cols-1 gap-x-2.5 gap-y-1 border-b border-border px-2.5 py-[7px] last:border-b-0 @md:grid-cols-[112px_minmax(0,1fr)]", children: [
    /* @__PURE__ */ jsxRuntime.jsx("span", { className: ui.cn(LABEL, "pt-0.5"), children: title }),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex min-w-0 flex-col gap-1", children })
  ] });
}
function IoValue({ row }) {
  const [all, setAll] = React2__namespace.useState(false);
  const text = all && row.full ? row.full : row.value;
  return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
    row.code || all ? /* @__PURE__ */ jsxRuntime.jsx("pre", { className: "m-0 whitespace-pre-wrap break-words border border-border bg-background px-2 py-1.5 font-mono text-xs", children: text }) : /* @__PURE__ */ jsxRuntime.jsx("span", { className: "leading-[18px]", children: text }),
    row.full && row.full !== row.value ? /* @__PURE__ */ jsxRuntime.jsx(
      "button",
      {
        type: "button",
        "aria-expanded": all,
        className: "self-start text-sm text-info hover:text-foreground",
        onClick: () => setAll((on) => !on),
        children: all ? "\u25BE Show less" : "\u25B8 Show all"
      }
    ) : null
  ] });
}
function sections(rows) {
  const out = [];
  for (const row of rows) {
    const last = out[out.length - 1];
    if (last && last[0] === row.label) last[1].push(row);
    else out.push([row.label, [row]]);
  }
  return out;
}
function StepRecord({ step }) {
  const live = step.state === "running" || step.state === "retrying";
  const rows = [...step.io?.input ?? [], ...step.io?.output ?? []];
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mx-3 mb-2.5 flex flex-col border border-border bg-chrome", children: [
    step.thinking && !live ? /* @__PURE__ */ jsxRuntime.jsx(RecordSection, { title: "thought", children: /* @__PURE__ */ jsxRuntime.jsx("span", { className: "leading-[18px]", children: step.thinking.trim() }) }) : null,
    sections(rows).map(([label, group], i) => /* @__PURE__ */ jsxRuntime.jsx(RecordSection, { title: label, children: group.map((row, j) => /* @__PURE__ */ jsxRuntime.jsx(IoValue, { row }, j)) }, `${label}-${i}`)),
    step.error ? /* @__PURE__ */ jsxRuntime.jsx(RecordSection, { title: "what happened", children: /* @__PURE__ */ jsxRuntime.jsx("span", { className: "leading-[18px]", children: step.error }) }) : null
  ] });
}
var hasRecord = (step) => !!(step.io?.input?.length || step.io?.output?.length || step.error || step.thinking);
function StepRow({ turn, step, first }) {
  const ctx = useChatSessionContext();
  const id = step.id ?? step.label;
  const time = stepTime(step, ctx.now);
  const live = step.state === "running" || step.state === "retrying";
  const thinking = live && !!step.thinking && !step.detail;
  const text = thinking ? `\u2026${step.thinking.slice(-90)}` : [stepDescription(step), step.result].filter(Boolean).join(" \xB7 ");
  const open = (ctx.recordOpen(turn.id, id) ?? ctx.stepsOpen(turn.id, false)) && hasRecord(step);
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: ui.cn("flex min-w-0 flex-col", !first && "border-t border-border"), children: [
    /* @__PURE__ */ jsxRuntime.jsxs(
      "button",
      {
        type: "button",
        "aria-expanded": hasRecord(step) ? open : void 0,
        disabled: !hasRecord(step),
        onClick: () => ctx.toggleRecord(turn.id, id, !open),
        className: "grid grid-cols-[14px_max-content_minmax(0,1fr)_auto] items-baseline gap-x-2.5 px-3 py-2 text-left enabled:cursor-pointer enabled:hover:bg-accent/40",
        children: [
          /* @__PURE__ */ jsxRuntime.jsx(ui.StatusDot, { tone: DOT[step.state], size: "md", className: "self-center" }),
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: ui.cn(thinking ? "font-sans" : "font-mono font-semibold"), children: thinking ? "thinking" : step.label }),
          /* @__PURE__ */ jsxRuntime.jsx(
            "span",
            {
              className: ui.cn(
                "min-w-0 truncate text-sm",
                step.state === "failed" ? "text-destructive" : "text-muted-foreground",
                thinking && "italic"
              ),
              children: text
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-sm text-muted-foreground tabular-nums", children: time !== void 0 && !live ? formatDuration(time) : "" })
        ]
      }
    ),
    open ? /* @__PURE__ */ jsxRuntime.jsx(StepRecord, { step }) : null
  ] });
}
var STEP_FOLD = 40;
function waitedFor(ms) {
  const t = Math.floor(ms / 1e3);
  const pair = (a, x, b, y) => b ? `${a}${x} ${b}${y}` : `${a}${x}`;
  if (t < 60) return `${t}s`;
  if (t < 3600) return pair(Math.floor(t / 60), "m", t % 60, "s");
  if (t < 86400) return pair(Math.floor(t / 3600), "h", Math.floor(t % 3600 / 60), "m");
  return pair(Math.floor(t / 86400), "d", Math.floor(t % 86400 / 3600), "h");
}
function WaitingBox({ turn, step }) {
  const ctx = useChatSessionContext();
  const wait = step.wait;
  const waited = elapsedSince(wait.since, ctx.now);
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { role: "alert", className: "flex flex-col gap-2 border-t border-warning px-3 py-2.5", children: [
    /* @__PURE__ */ jsxRuntime.jsx("span", { className: "font-semibold", children: wait.title }),
    wait.text ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "leading-[18px] text-muted-foreground", children: wait.text }) : null,
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntime.jsx(
        ui.Button,
        {
          size: "sm",
          onClick: () => ctx.emit({ type: "action", turn: turn.id, action: "approve", value: step.id ?? step.label }),
          children: "Approve once"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(ui.Button, { size: "sm", variant: "outline", onClick: () => ctx.emit({ type: "stop" }), children: "Stop the run" }),
      waited !== void 0 ? /* @__PURE__ */ jsxRuntime.jsxs(
        "span",
        {
          role: "timer",
          "aria-label": "Time spent waiting for you",
          className: "ml-auto text-sm text-muted-foreground tabular-nums",
          children: [
            "Waiting ",
            waitedFor(waited)
          ]
        }
      ) : null
    ] })
  ] });
}
function StepsCard({ turn }) {
  const [all, setAll] = React2__namespace.useState(false);
  const steps = turn.trace ?? [];
  const folded = !all && steps.length > STEP_FOLD ? steps.length - STEP_FOLD : 0;
  const waiting = steps.find((s) => s.state === "waiting" && s.wait);
  return /* @__PURE__ */ jsxRuntime.jsxs("section", { "aria-label": "Steps", className: "flex min-w-0 flex-col border border-border bg-card", children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center gap-2 border-b border-border px-3 py-1.5 text-sm text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: LABEL, children: "Steps" }),
      /* @__PURE__ */ jsxRuntime.jsxs("span", { children: [
        steps.length,
        " ",
        steps.length === 1 ? "step" : "steps",
        folded ? ` \xB7 ${folded} earlier folded` : ""
      ] }),
      folded ? /* @__PURE__ */ jsxRuntime.jsx("button", { type: "button", className: "ml-auto text-info hover:text-foreground", onClick: () => setAll(true), children: "Show all" }) : null
    ] }),
    steps.slice(folded).map((step, i) => /* @__PURE__ */ jsxRuntime.jsx(StepRow, { turn, step, first: i === 0 }, step.id ?? folded + i)),
    waiting ? /* @__PURE__ */ jsxRuntime.jsx(WaitingBox, { turn, step: waiting }) : null
  ] });
}
function PathIcon({ path, className }) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "svg",
    {
      viewBox: "0 0 16 16",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.3,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
      className: ui.cn("size-3.5 shrink-0", className),
      children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: path })
    }
  );
}
function AttachmentChip({ name, onRemove }) {
  return /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "inline-flex max-w-40 items-center gap-1 rounded-control border border-border bg-muted/40 px-2 py-1 text-sm", children: [
    /* @__PURE__ */ jsxRuntime.jsx("span", { className: "truncate", children: name }),
    onRemove ? /* @__PURE__ */ jsxRuntime.jsx(
      "button",
      {
        type: "button",
        onClick: onRemove,
        "aria-label": `Remove ${name}`,
        className: "shrink-0 rounded-sm px-0.5 text-muted-foreground hover:bg-accent hover:text-foreground",
        children: "\xD7"
      }
    ) : null
  ] });
}
function ContextChip({ chip, onRemove }) {
  return /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "inline-flex max-w-full items-center gap-1.5 rounded-control border border-border bg-card py-px pr-0.5 pl-2 text-sm", children: [
    /* @__PURE__ */ jsxRuntime.jsx("span", { "aria-hidden": true, className: "size-2 shrink-0 rounded-full", style: { background: color.colorVarByString(chip.kind ?? chip.label) } }),
    chip.kind ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-muted-foreground", children: chip.kind }) : null,
    /* @__PURE__ */ jsxRuntime.jsx("span", { className: "min-w-0 truncate font-mono font-semibold", children: chip.label }),
    /* @__PURE__ */ jsxRuntime.jsx(
      "button",
      {
        type: "button",
        onClick: onRemove,
        "aria-label": `Remove ${chip.label}`,
        title: "Remove from the context",
        className: "inline-flex size-[18px] shrink-0 items-center justify-center rounded-sm text-muted-foreground hover:bg-accent hover:text-foreground",
        children: "\xD7"
      }
    )
  ] });
}
function ControlMenu({ control, value, onValueChange, disabled }) {
  const [open, setOpen] = React2__namespace.useState(false);
  const picked = control.options.find((o) => o.value === value);
  const many = control.options.filter((o) => !o.disabled).length > 1;
  const mono = !control.icon;
  return /* @__PURE__ */ jsxRuntime.jsxs(ui.Popover, { open: open && !disabled, onOpenChange: setOpen, children: [
    /* @__PURE__ */ jsxRuntime.jsx(ui.PopoverTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntime.jsxs(
      "button",
      {
        type: "button",
        "aria-label": control.label,
        "aria-haspopup": "listbox",
        disabled,
        title: disabled ? "Fixed while a question runs. Change it for the next one." : control.label,
        className: "-ml-1.5 inline-flex min-w-0 items-center gap-1.5 rounded-control px-1.5 py-0.5 text-muted-foreground enabled:hover:bg-accent enabled:hover:text-foreground disabled:opacity-55",
        children: [
          control.icon ? /* @__PURE__ */ jsxRuntime.jsx(PathIcon, { path: control.icon, className: "size-3" }) : null,
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: ui.cn("truncate text-xs", mono && "font-mono"), children: picked?.label ?? control.placeholder }),
          many ? /* @__PURE__ */ jsxRuntime.jsx("span", { "aria-hidden": true, className: "text-[10px]", children: "\u25B4" }) : null
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntime.jsxs(ui.PopoverContent, { side: "top", align: "start", sideOffset: 8, className: "flex w-72 flex-col p-0", children: [
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: ui.cn(LABEL, "px-2.5 pt-2 pb-1"), children: control.label }),
      /* @__PURE__ */ jsxRuntime.jsx("div", { role: "listbox", "aria-label": control.label, className: "flex flex-col", children: control.options.map((o) => {
        const selected = o.value === value;
        const sub = [o.group, o.hint].filter(Boolean).join(" \xB7 ");
        return /* @__PURE__ */ jsxRuntime.jsxs(
          "button",
          {
            type: "button",
            role: "option",
            "aria-selected": selected,
            "aria-disabled": o.disabled,
            disabled: o.disabled,
            onClick: () => {
              onValueChange(o.value);
              setOpen(false);
            },
            className: ui.cn(
              "grid grid-cols-[16px_minmax(0,1fr)] gap-x-2 gap-y-0.5 px-2.5 py-[7px] text-left disabled:cursor-not-allowed disabled:opacity-45",
              selected ? "bg-secondary" : "enabled:hover:bg-accent"
            ),
            children: [
              /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-xs leading-[18px]", children: selected ? "\u2713" : "" }),
              /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "flex min-w-0 flex-col", children: [
                /* @__PURE__ */ jsxRuntime.jsx("span", { className: ui.cn("font-semibold", mono ? "font-mono text-xs" : "text-base"), children: o.label }),
                sub ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-sm text-muted-foreground", children: sub }) : null
              ] })
            ]
          },
          o.value
        );
      }) }),
      control.note ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "border-t border-border px-2.5 py-1.5 text-sm text-muted-foreground", children: control.note }) : null
    ] })
  ] });
}
function Budget({ used, limit }) {
  const share = limit ? Math.min(used / limit, 1) : 0;
  return /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "inline-flex items-center gap-2 text-sm text-muted-foreground tabular-nums", children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      "span",
      {
        role: "img",
        "aria-label": "Token budget used",
        className: "inline-block h-1 w-16 overflow-hidden rounded-full bg-secondary @md:w-[120px]",
        children: /* @__PURE__ */ jsxRuntime.jsx("span", { className: "block h-full bg-primary", style: { width: `${(share * 100).toFixed(1)}%` } })
      }
    ),
    (used / 1e3).toFixed(1),
    "k of ",
    Math.round(limit / 1e3),
    "k tokens"
  ] });
}
function initialSettings(composer) {
  const out = {};
  for (const c of composer?.controls ?? []) out[c.id] = c.default ?? c.options[0]?.value ?? "";
  return out;
}
var READOUT_DOT = {
  success: "bg-success",
  warning: "bg-warning",
  info: "bg-info",
  muted: "bg-muted-foreground"
};
function Readout({ readout, onOpen }) {
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "button",
    {
      type: "button",
      "aria-label": readout.label,
      title: readout.label,
      onClick: onOpen,
      className: "inline-flex min-w-0 items-center gap-1.5 rounded-control px-1 py-0.5 text-muted-foreground hover:bg-accent hover:text-foreground",
      children: [
        readout.tone ? /* @__PURE__ */ jsxRuntime.jsx(
          "span",
          {
            role: "img",
            "aria-label": readout.toneLabel ?? readout.tone,
            className: ui.cn("size-1.5 shrink-0 rounded-full", READOUT_DOT[readout.tone])
          }
        ) : null,
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "truncate font-mono text-xs", children: readout.text })
      ]
    }
  );
}
function ComposerBar({ isRunning: isRunning2, onStop }) {
  const { spec, emit, icons, setComposer } = useChatSessionContext();
  const composer = spec.composer;
  const controls = composer?.controls ?? [];
  const readouts = composer?.readouts ?? [];
  const context = composer?.context ?? [];
  const held = composer?.held;
  const alerts = composer?.alerts ?? [];
  const busy = isRunning2 || !!held;
  const [draft, setDraft] = React2__namespace.useState("");
  const [files, setFiles] = React2__namespace.useState([]);
  const [picks, setPicks] = React2__namespace.useState({});
  const settings = initialSettings(composer);
  for (const c of controls) {
    const pick = picks[c.id];
    if (pick !== void 0 && c.options.some((o) => o.value === pick)) settings[c.id] = pick;
    if (c.value !== void 0) settings[c.id] = c.value;
  }
  const fileInput = React2__namespace.useRef(null);
  const picked = controls.map((c) => c.options.find((o) => o.value === settings[c.id])).filter(Boolean);
  const placeholder = picked.find((o) => o?.placeholder)?.placeholder ?? composer?.placeholder;
  const mono = picked.some((o) => o?.mono);
  const setting = (id, value) => {
    setPicks((prev) => ({ ...prev, [id]: value }));
    emit({ type: "setting", id, value });
  };
  const send = () => {
    const text = draft.trim();
    if (!text && !files.length) return;
    emit({
      type: "prompt",
      text,
      ...context.length ? { context: context.map((c) => c.id) } : {},
      ...controls.length ? { settings } : {},
      ...files.length ? { files } : {}
    });
    setDraft("");
    setFiles([]);
  };
  const attach = composer?.attach;
  const attachOptions = typeof attach === "object" ? attach : {};
  const label = composer?.label ?? "Message";
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { ref: setComposer, className: "relative flex shrink-0 flex-col gap-2 border-t border-border px-3 py-3 @md:px-6", children: [
    alerts.map((a, i) => /* @__PURE__ */ jsxRuntime.jsx(
      blocks.AlertBlock,
      {
        spec: a,
        onAction: (_, id) => emit({ type: "action", turn: "composer", action: String(id) })
      },
      `${a.code ?? ""}${i}`
    )),
    context.length || files.length ? /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex max-h-16 flex-wrap items-center gap-1.5 overflow-y-auto", children: [
      context.map((c) => /* @__PURE__ */ jsxRuntime.jsx(ContextChip, { chip: c, onRemove: () => emit({ type: "remove-context", id: c.id }) }, c.id)),
      files.map((f, i) => /* @__PURE__ */ jsxRuntime.jsx(
        AttachmentChip,
        {
          name: f.name,
          onRemove: () => setFiles((prev) => prev.filter((_, j) => j !== i))
        },
        `${f.name}-${i}`
      )),
      context.length > 1 ? /* @__PURE__ */ jsxRuntime.jsx(
        "button",
        {
          type: "button",
          className: "text-sm text-info hover:text-foreground",
          onClick: () => {
            for (const c of context) emit({ type: "remove-context", id: c.id });
          },
          children: "Clear all"
        }
      ) : null
    ] }) : null,
    /* @__PURE__ */ jsxRuntime.jsx(
      "textarea",
      {
        "aria-label": label,
        placeholder,
        rows: 2,
        value: draft,
        onChange: (e) => setDraft(e.target.value),
        onKeyDown: (e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            if (!busy) send();
          }
        },
        className: ui.cn(
          "w-full resize-none rounded-control border border-input bg-card px-2.5 py-2 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
          mono && "font-mono"
        )
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-1.5", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex min-w-0 flex-1 items-center gap-x-3", children: [
        controls.map((c) => /* @__PURE__ */ jsxRuntime.jsx("span", { className: "flex shrink-0", children: /* @__PURE__ */ jsxRuntime.jsx(
          ControlMenu,
          {
            control: c,
            value: settings[c.id] ?? "",
            onValueChange: (v) => setting(c.id, v),
            disabled: busy
          }
        ) }, c.id)),
        readouts.map((r) => /* @__PURE__ */ jsxRuntime.jsx(Readout, { readout: r, onOpen: () => emit({ type: "readout", id: r.id }) }, r.id))
      ] }),
      attach ? /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          "input",
          {
            ref: fileInput,
            type: "file",
            hidden: true,
            accept: attachOptions.accept,
            multiple: attachOptions.multiple ?? true,
            onChange: (e) => {
              const list = e.target.files;
              if (list?.length) setFiles((prev) => [...prev, ...Array.from(list)]);
              e.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "button",
          {
            type: "button",
            onClick: () => fileInput.current?.click(),
            title: "Attach files",
            "aria-label": "Attach files",
            className: "inline-flex size-7 shrink-0 items-center justify-center rounded-control text-muted-foreground hover:bg-accent",
            children: icons.attach
          }
        )
      ] }) : null,
      spec.budget ? /* @__PURE__ */ jsxRuntime.jsx(Budget, { used: spec.budget.used, limit: spec.budget.limit }) : null,
      held ? /* @__PURE__ */ jsxRuntime.jsxs("span", { role: "status", className: "inline-flex min-w-0 items-center gap-1.5 text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntime.jsx("span", { "aria-hidden": true, className: "size-1.5 shrink-0 rounded-full bg-warning" }),
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "truncate", children: held })
      ] }) : null,
      busy ? /* @__PURE__ */ jsxRuntime.jsx(ui.Button, { size: "icon-sm", variant: "outline", className: "shrink-0", onClick: onStop, "aria-label": "Stop", title: "Stop", children: icons.stop }) : /* @__PURE__ */ jsxRuntime.jsx(
        ui.Button,
        {
          size: "icon-sm",
          className: "shrink-0",
          onClick: send,
          disabled: !draft.trim() && !files.length,
          "aria-label": "Send",
          title: "Send",
          children: icons.send
        }
      )
    ] })
  ] });
}
function NoteLine({ turn, onEvent }) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { role: "separator", className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
    /* @__PURE__ */ jsxRuntime.jsx("span", { "aria-hidden": "true", className: "h-px flex-1 bg-border" }),
    /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "min-w-0 text-center", children: [
      turn.text,
      turn.action ? /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
        " ",
        /* @__PURE__ */ jsxRuntime.jsx(
          "button",
          {
            type: "button",
            className: "cursor-pointer text-primary underline-offset-2 hover:underline",
            onClick: () => onEvent({ type: "action", turn: turn.id, action: turn.action.id }),
            children: turn.action.label
          }
        )
      ] }) : null
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx("span", { "aria-hidden": "true", className: "h-px flex-1 bg-border" })
  ] });
}
var n = (value) => value.toLocaleString("en-GB");
var k = (value) => `${(value / 1e3).toFixed(1)}k`;
var TONE = { error: "bg-destructive", warning: "bg-warning", success: "bg-success" };
function Heading({ children, first }) {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: ui.cn(LABEL, "px-2.5 pb-1", first ? "pt-2.5" : "pt-3"), children });
}
function Dot({ name }) {
  return /* @__PURE__ */ jsxRuntime.jsx("span", { "aria-hidden": true, className: "size-[9px] shrink-0 rounded-full", style: { background: color.colorVarByString(name) } });
}
function RunReportView({ report, model, onExport, onOpenStep }) {
  const caption = (figure) => report.captions?.[figure];
  const tiles = [
    { figure: "calls", label: "Tool calls", value: n(report.calls) },
    { figure: "reads", label: "Reads", value: n(report.reads) },
    { figure: "writes", label: "Writes", value: n(report.writes) },
    { figure: "failed", label: "Failed", value: n(report.failed), tone: report.failed ? "text-destructive" : void 0 },
    { figure: "approved", label: "Approved by you", value: n(report.approved) },
    { figure: "rows", label: "Rows read", value: n(report.rows) },
    ...report.files !== void 0 ? [{ figure: "files", label: "Files read", value: n(report.files) }] : [],
    ...report.connections ? [{ figure: "connections", label: "Connections", value: n(report.connections.filter((c) => !c.tokens).length) }] : [],
    ...report.llmCalls !== void 0 ? [{ figure: "llmCalls", label: "LLM calls", value: n(report.llmCalls) }] : [],
    { figure: "tokensIn", label: "Tokens in", value: k(report.tokens.in) },
    { figure: "tokensOut", label: "Tokens out", value: k(report.tokens.out) },
    ...report.duration !== void 0 ? [{ figure: "duration", label: "Took", value: formatDuration(report.duration) }] : []
  ];
  const captionOf = (figure) => caption(figure) ?? (figure === "llmCalls" ? model : void 0) ?? (figure === "duration" && report.waited ? `${formatDuration(report.waited)} waiting for you` : void 0);
  const final = report.final !== false;
  const connections = report.connections ?? [];
  const issues = report.issues ?? [];
  return /* @__PURE__ */ jsxRuntime.jsxs("section", { "aria-label": "Run report", className: "flex min-w-0 flex-col border border-border bg-card", children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-0.5 border-b border-border bg-chrome py-1.5 pr-1.5 pl-2.5", children: [
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: LABEL, children: "Run report" }),
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-sm text-muted-foreground", children: [final ? "final" : "so far", report.id ? `run ${report.id}` : void 0, report.writes ? void 0 : "read only"].filter(Boolean).join(" \xB7 ") }),
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "grow" }),
      onExport ? /* @__PURE__ */ jsxRuntime.jsx(ui.Button, { variant: "ghost", size: "xs", onClick: onExport, children: "Export JSON" }) : null
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "grid grid-cols-2 @md:grid-cols-4", children: tiles.map((t) => /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-0.5 border-r border-b border-border px-3 py-2.5", children: [
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-xs text-muted-foreground", children: t.label }),
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: ui.cn("text-[20px] leading-[26px] font-semibold tabular-nums", t.tone), children: t.value }),
      captionOf(t.figure) ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-xs text-muted-foreground", children: captionOf(t.figure) }) : null
    ] }, t.figure)) }),
    connections.length ? /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
      /* @__PURE__ */ jsxRuntime.jsx(Heading, { children: "What each connection did" }),
      /* @__PURE__ */ jsxRuntime.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntime.jsxs("table", { className: "w-full min-w-[520px] border-collapse text-sm tabular-nums", children: [
        /* @__PURE__ */ jsxRuntime.jsx("thead", { children: /* @__PURE__ */ jsxRuntime.jsxs("tr", { className: "border-b border-border text-xs tracking-[0.06em] text-muted-foreground uppercase", children: [
          /* @__PURE__ */ jsxRuntime.jsx("th", { className: "px-2.5 py-1 text-left font-normal", children: "Connection" }),
          ["Calls", "Reads", "Writes", "Failed", "Read", "Returned"].map((h) => /* @__PURE__ */ jsxRuntime.jsx("th", { className: "px-2.5 py-1 text-right font-normal", children: h }, h))
        ] }) }),
        /* @__PURE__ */ jsxRuntime.jsx("tbody", { children: connections.map((c) => /* @__PURE__ */ jsxRuntime.jsxs("tr", { className: "border-b border-border", children: [
          /* @__PURE__ */ jsxRuntime.jsx("td", { className: "px-2.5 py-[7px]", children: /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntime.jsx(Dot, { name: c.name }),
            /* @__PURE__ */ jsxRuntime.jsx("span", { className: "font-semibold", children: c.name })
          ] }) }),
          /* @__PURE__ */ jsxRuntime.jsx("td", { className: "px-2.5 text-right", children: n(c.calls) }),
          /* @__PURE__ */ jsxRuntime.jsx("td", { className: "px-2.5 text-right", children: c.tokens ? "\u2014" : n(c.reads ?? c.calls) }),
          /* @__PURE__ */ jsxRuntime.jsx("td", { className: "px-2.5 text-right", children: c.tokens ? "\u2014" : n(c.writes ?? 0) }),
          /* @__PURE__ */ jsxRuntime.jsx("td", { className: "px-2.5 text-right", children: n(c.failed ?? 0) }),
          /* @__PURE__ */ jsxRuntime.jsx("td", { className: "px-2.5 text-right", children: c.tokens ? `\u2191 ${k(c.tokens.in)}` : c.files !== void 0 ? `${n(c.files)} files` : n(c.rows) }),
          /* @__PURE__ */ jsxRuntime.jsx("td", { className: "px-2.5 text-right", children: c.tokens ? `\u2193 ${k(c.tokens.out)}` : c.returned !== void 0 ? n(c.returned) : "\u2014" })
        ] }, c.name)) })
      ] }) })
    ] }) : null,
    /* @__PURE__ */ jsxRuntime.jsx(Heading, { children: "What went wrong or needed you" }),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex flex-col gap-2 border-b border-border px-2.5 pt-1.5 pb-3", children: issues.length ? issues.map((issue, i) => /* @__PURE__ */ jsxRuntime.jsxs(
      "button",
      {
        type: "button",
        onClick: () => onOpenStep?.(issue.step),
        className: "flex items-start gap-2 text-left leading-[18px]",
        children: [
          /* @__PURE__ */ jsxRuntime.jsx("span", { "aria-hidden": true, className: ui.cn("mt-[5px] size-2 shrink-0 rounded-full", TONE[issue.tone]) }),
          /* @__PURE__ */ jsxRuntime.jsxs("span", { children: [
            issue.text,
            " ",
            /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-info", children: "See the step" })
          ] })
        ]
      },
      i
    )) : /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-muted-foreground", children: "Nothing so far." }) }),
    /* @__PURE__ */ jsxRuntime.jsx(Heading, { children: "What left for the LLM" }),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "grid grid-cols-1 gap-3 border-b border-border px-2.5 pt-1.5 pb-3 @md:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-1", children: [
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-xs tracking-[0.06em] text-success uppercase", children: "Sent" }),
        (report.sent ?? []).map((s) => /* @__PURE__ */ jsxRuntime.jsxs("span", { children: [
          s.label,
          s.count !== void 0 ? /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "text-muted-foreground tabular-nums", children: [
            " ",
            "\xB7 ",
            n(s.count),
            s.chars !== void 0 ? ` \xB7 ${n(s.chars)} characters` : ""
          ] }) : null
        ] }, s.label))
      ] }),
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-1", children: [
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-xs tracking-[0.06em] text-muted-foreground uppercase", children: "Not sent" }),
        (report.notSent?.length ? report.notSent : ["Nothing held back"]).map((x) => /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-muted-foreground", children: x }, x))
      ] })
    ] }),
    report.untouched?.length ? /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1.5 p-2.5 text-sm text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntime.jsx("span", { children: "Allowed in this World, not touched:" }),
      report.untouched.map((u) => /* @__PURE__ */ jsxRuntime.jsx("span", { className: "rounded-control border border-dashed border-border px-1.5", children: u }, u))
    ] }) : null
  ] });
}
var TOOK = { done: "Answered in", failed: "Failed after", stopped: "Stopped after", live: "", waiting: "" };
var k2 = (value) => `${(value / 1e3).toFixed(1)}k`;
function RunFooter({ turn }) {
  const ctx = useChatSessionContext();
  const outcome = runOutcome(turn);
  const live = outcome === "live" || outcome === "waiting";
  const time = answerTime(turn, ctx.now);
  const steps = turn.trace?.length ?? 0;
  const step = currentStep(turn);
  const n2 = step ? (turn.trace ?? []).indexOf(step) + 1 : 0;
  const tokens = turn.report ? `\u2191 ${k2(turn.report.tokens.in)} \u2193 ${k2(turn.report.tokens.out)} tokens` : void 0;
  const first = outcome === "waiting" ? `Waiting for you \xB7 step ${n2}` : live ? ["Working", step ? `step ${n2} \xB7 ${step.label}` : void 0].filter(Boolean).join(" \xB7 ") : outcome === "stopped" ? "Stopped by you \xB7 nothing more was read" : outcome === "failed" ? "The run failed." : turn.meta;
  const at = live ? void 0 : clockTime(turn.at);
  const open = ctx.stepsOpen(turn.id, false);
  const took = time === void 0 ? void 0 : live ? formatDuration(time) : `${TOOK[outcome]} ${formatDuration(time, { spaced: true })}`;
  const rest = [!live && steps ? `${steps} ${steps === 1 ? "step" : "steps"}` : void 0, tokens].filter(Boolean);
  const second = at || took || rest.length;
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-wrap items-center gap-x-2.5 gap-y-1.5", children: [
    /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "flex min-w-0 flex-[1_1_200px] flex-col gap-0.5 text-sm leading-[18px] text-muted-foreground", children: [
      first ? /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "inline-flex items-baseline gap-1.5", children: [
        live || outcome === "stopped" || outcome === "failed" ? /* @__PURE__ */ jsxRuntime.jsx(
          ui.StatusDot,
          {
            tone: outcome === "waiting" ? "warning" : live ? "running" : "error",
            size: "md",
            className: "self-center"
          }
        ) : null,
        /* @__PURE__ */ jsxRuntime.jsx("span", { children: first })
      ] }) : null,
      second ? /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "flex flex-wrap items-baseline gap-x-1.5 tabular-nums", children: [
        at ? /* @__PURE__ */ jsxRuntime.jsx("span", { children: at }) : null,
        took ? /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
          at ? /* @__PURE__ */ jsxRuntime.jsx("span", { "aria-hidden": true, children: "\xB7" }) : null,
          live ? /* @__PURE__ */ jsxRuntime.jsx("span", { children: took }) : (
            // The time the whole answer took opens the run, or every step when the host opens none.
            /* @__PURE__ */ jsxRuntime.jsx(
              "button",
              {
                type: "button",
                "aria-haspopup": ctx.opensRuns ? "dialog" : void 0,
                "aria-expanded": ctx.opensRuns ? void 0 : open,
                className: "underline decoration-dotted underline-offset-2 hover:text-foreground",
                onClick: () => ctx.opensRuns ? ctx.emit({ type: "open-run", turn: turn.id }) : ctx.setSteps(turn.id, !open),
                children: took
              }
            )
          )
        ] }) : null,
        rest.map((part, i) => /* @__PURE__ */ jsxRuntime.jsxs("span", { children: [
          i || at || took ? /* @__PURE__ */ jsxRuntime.jsx("span", { "aria-hidden": true, children: "\xB7 " }) : null,
          part
        ] }, part))
      ] }) : null
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx(AnswerActions, { turn })
  ] });
}
function WebAnswer({ turn, chrome = true }) {
  const ctx = useChatSessionContext();
  const outcome = runOutcome(turn);
  const live = outcome === "live" || outcome === "waiting";
  const { inCard, own } = splitBlocks(turn, ctx.registry);
  const blocks = [...inCard, ...own];
  return (
    // `group/answer`: an action drawn on hover shows while any of the answer is hovered or focused.
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "group/answer flex min-w-0 flex-col gap-4", children: [
      turn.trace?.length ? /* @__PURE__ */ jsxRuntime.jsx(StepsCard, { turn }) : null,
      blocks.length ? /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex min-w-0 flex-col gap-2.5 leading-5", children: blocks.map((b, i) => /* @__PURE__ */ jsxRuntime.jsx(BlockView, { block: b, turn, registry: ctx.registry, onEvent: ctx.emit }, `${b.kind}-${i}`)) }) : null,
      turn.outcome && !live ? /* @__PURE__ */ jsxRuntime.jsx(OutcomeView, { outcome: turn.outcome, turn, onEvent: ctx.emit, tone: outcome === "failed" ? "bad" : void 0 }) : null,
      chrome ? /* @__PURE__ */ jsxRuntime.jsx(RunFooter, { turn }) : null,
      turn.report && ctx.reportOpen(turn.id) ? /* @__PURE__ */ jsxRuntime.jsx(
        RunReportView,
        {
          report: turn.report,
          model: ctx.spec.agent?.model,
          onExport: () => ctx.emit({ type: "action", turn: turn.id, action: "export-report" }),
          onOpenStep: (step) => {
            if (step) ctx.toggleRecord(turn.id, step, true);
            else ctx.toggleSteps(turn.id, true);
            ctx.scrollToTurn(turn.id);
          }
        }
      ) : null
    ] })
  );
}
function WebExchange({ exchange }) {
  const ctx = useChatSessionContext();
  const prompt = exchange.prompt;
  return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
    exchange.note ? /* @__PURE__ */ jsxRuntime.jsx("div", { id: turnDomId(ctx.spec, exchange.note.id), className: "scroll-mt-3", children: /* @__PURE__ */ jsxRuntime.jsx(NoteLine, { turn: exchange.note, onEvent: ctx.emit }) }) : null,
    prompt ? /* @__PURE__ */ jsxRuntime.jsx(
      "div",
      {
        id: turnDomId(ctx.spec, prompt.id),
        className: "max-w-full scroll-mt-3 self-end rounded-control border border-border bg-card px-3.5 py-2.5 whitespace-pre-wrap",
        children: prompt.text
      }
    ) : null,
    exchange.replies.map((reply) => /* @__PURE__ */ jsxRuntime.jsx("div", { id: turnDomId(ctx.spec, reply.id), className: "min-w-0 scroll-mt-3", children: isAnswer(reply) ? /* @__PURE__ */ jsxRuntime.jsx(WebAnswer, { turn: reply }) : /* @__PURE__ */ jsxRuntime.jsx(AskView, { turn: reply, registry: ctx.registry, onEvent: ctx.emit, now: ctx.now }) }, reply.id))
  ] });
}
function WebSession({ running, onStop, header, onClose, emptyState, className }) {
  const ctx = useChatSessionContext();
  const access = ctx.spec.access;
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: ui.cn("@container flex h-full min-h-0 flex-col bg-chrome", className), children: [
    header === true ? /* @__PURE__ */ jsxRuntime.jsx(SessionHeader, { onClose }) : header || null,
    access?.world || access?.policy ? (
      // Where it reads, under whichever header the host gave it — or none.
      /* @__PURE__ */ jsxRuntime.jsx("div", { className: "shrink-0 border-b border-border px-3 py-2 @md:px-6", children: /* @__PURE__ */ jsxRuntime.jsx(
        SessionAccess,
        {
          world: access.world,
          policy: access.policy,
          blocked: access.blocked,
          onAction: (id) => ctx.emit({ type: "action", turn: "session", action: id })
        }
      ) })
    ) : null,
    /* @__PURE__ */ jsxRuntime.jsx(
      ChatSessionFrame,
      {
        className: "min-h-0 flex-1",
        autoScrollKey: ctx.spec.turns.length,
        emptyState,
        bodyClassName: "gap-4 p-3 @md:p-6",
        footer: /* @__PURE__ */ jsxRuntime.jsx(ComposerBar, { isRunning: running, onStop }),
        children: exchangesOf(ctx.spec).map((exchange) => /* @__PURE__ */ jsxRuntime.jsx(WebExchange, { exchange }, exchange.id))
      }
    )
  ] });
}
var handlerName = (type) => `on${type.replace(/(^|-)([a-z])/g, (_, __, c) => c.toUpperCase())}`;
var ChatSession = React2__namespace.forwardRef(function ChatSession2(props, ref) {
  const {
    spec,
    stream,
    onStreamEnd,
    onStreamError,
    registry,
    icons,
    now: fixedNow,
    onClose,
    header,
    emptyState,
    actions = DEFAULT_ANSWER_ACTIONS,
    className
  } = props;
  const { live, stop: stopStream } = blocks.useStreamedSpec(spec, stream, applyPatches, {
    onEnd: onStreamEnd,
    onError: onStreamError,
    stopPatches
  });
  const running = live.turns.some((t) => isAnswer(t) && runOutcome(t) === "live");
  const waiting = live.turns.some((t) => isAnswer(t) && runOutcome(t) === "waiting");
  const now = useClock(fixedNow, running || waiting);
  const resolved = React2__namespace.useMemo(() => resolveRegistry(registry), [registry]);
  const resolvedIcons = React2__namespace.useMemo(() => ({ ...DEFAULT_ICONS, ...icons }), [icons]);
  const viewState = useViewState();
  const root = React2__namespace.useRef(null);
  const composer = React2__namespace.useRef(null);
  const setComposer = React2__namespace.useCallback((element) => {
    composer.current = element;
  }, []);
  const latest = React2__namespace.useRef(props);
  const liveRef = React2__namespace.useRef(live);
  React2__namespace.useLayoutEffect(() => {
    latest.current = props;
    liveRef.current = live;
  });
  const emit = React2__namespace.useCallback((event) => {
    const handler = latest.current[handlerName(event.type)];
    if (typeof handler === "function") handler(event);
    latest.current.onEvent?.(event);
  }, []);
  const stop = React2__namespace.useCallback(() => {
    stopStream();
    emit({ type: "stop" });
  }, [stopStream, emit]);
  useStopKey(running, stop);
  const scrollToTurn = React2__namespace.useCallback((turnId) => {
    setTimeout(() => {
      const id = turnDomId(liveRef.current, turnId);
      root.current?.querySelector(`[id="${CSS.escape(id)}"]`)?.scrollIntoView({ block: "start", behavior: "smooth" });
    }, 80);
  }, []);
  const focusComposer = React2__namespace.useCallback(() => {
    composer.current?.querySelector("textarea")?.focus();
  }, []);
  React2__namespace.useImperativeHandle(
    ref,
    () => ({
      scrollToTurn,
      showSteps: (turnId, open = true) => viewState.toggleSteps(turnId, open),
      openStep: (turnId, stepId) => {
        viewState.toggleSteps(turnId, true);
        viewState.toggleRecord(turnId, stepId, true);
        scrollToTurn(turnId);
      },
      focusComposer
    }),
    [scrollToTurn, focusComposer, viewState]
  );
  const context = {
    spec: live,
    registry: resolved,
    emit,
    icons: resolvedIcons,
    now,
    opensRuns: typeof props.onOpenRun === "function",
    canHistory: typeof props.onHistory === "function",
    canNew: typeof props.onNewConversation === "function",
    stepsOpen: viewState.stepsOpen,
    toggleSteps: viewState.toggleSteps,
    setSteps: (turnId, open) => {
      viewState.toggleSteps(turnId, open);
      emit({ type: "toggle-steps", turn: turnId, open });
    },
    actions,
    reportOpen: viewState.reportOpen,
    toggleReport: viewState.toggleReport,
    recordOpen: viewState.recordOpen,
    toggleRecord: viewState.toggleRecord,
    rating: viewState.rating,
    rate: viewState.setRating,
    scrollToTurn,
    focusComposer,
    setComposer
  };
  const shared = {
    running,
    onStop: stop,
    header: header === void 0 ? !!live.title : header,
    onClose,
    emptyState,
    className
  };
  return /* @__PURE__ */ jsxRuntime.jsx(ChatSessionContext.Provider, { value: context, children: /* @__PURE__ */ jsxRuntime.jsx("div", { ref: root, className: "contents", children: /* @__PURE__ */ jsxRuntime.jsx(WebSession, { ...shared }) }) });
});
function useChatSession(initial) {
  const [spec, setSpec] = React2__namespace.useState(initial);
  const current = React2__namespace.useRef(spec);
  const controllers = React2__namespace.useRef(/* @__PURE__ */ new Set());
  const [streams, setStreams] = React2__namespace.useState(0);
  const set2 = React2__namespace.useCallback((next) => {
    current.current = next;
    setSpec(next);
  }, []);
  const apply = React2__namespace.useCallback(
    (patch) => set2(applyPatches(current.current, Array.isArray(patch) ? patch : [patch])),
    [set2]
  );
  const run = React2__namespace.useCallback(
    async (open) => {
      const controller = new AbortController();
      controllers.current.add(controller);
      setStreams((n2) => n2 + 1);
      try {
        for await (const batch of patchesOf(open(controller.signal))) {
          if (controller.signal.aborted) break;
          set2(applyPatches(current.current, batch));
        }
      } finally {
        controllers.current.delete(controller);
        setStreams((n2) => n2 - 1);
      }
      return current.current;
    },
    [set2]
  );
  const stream = React2__namespace.useCallback((source) => run(() => source), [run]);
  const play = React2__namespace.useCallback(
    (script, options) => run((signal) => playScript(script, { ...options, signal })),
    [run]
  );
  const abortAll = () => {
    for (const c of controllers.current) c.abort();
    controllers.current.clear();
  };
  const stop = React2__namespace.useCallback(() => {
    abortAll();
    set2(applyPatches(current.current, stopPatches(current.current)));
  }, [set2]);
  const reset = React2__namespace.useCallback(
    (next) => {
      abortAll();
      set2(next);
    },
    [set2]
  );
  React2__namespace.useEffect(() => () => abortAll(), []);
  return { spec, apply, stream, play, stop, reset, streaming: streams > 0, running: isRunning(spec) };
}
function ChatSessionTurn({ turn, onEvent, registry, now }) {
  const resolved = React2__namespace.useMemo(() => resolveRegistry(registry), [registry]);
  const view = useViewState();
  const [clock] = React2__namespace.useState(() => now ?? Date.now());
  const emit = React2__namespace.useCallback((event) => onEvent?.(event), [onEvent]);
  const context = {
    spec: { id: `turn-${turn.id}`, turns: [turn] },
    registry: resolved,
    emit,
    icons: DEFAULT_ICONS,
    now: now ?? clock,
    opensRuns: false,
    canHistory: false,
    canNew: false,
    stepsOpen: view.stepsOpen,
    toggleSteps: view.toggleSteps,
    setSteps: (turnId, open) => {
      view.toggleSteps(turnId, open);
      emit({ type: "toggle-steps", turn: turnId, open });
    },
    actions: [],
    reportOpen: view.reportOpen,
    toggleReport: view.toggleReport,
    recordOpen: view.recordOpen,
    toggleRecord: view.toggleRecord,
    rating: view.rating,
    rate: view.setRating,
    scrollToTurn: () => {
    },
    focusComposer: () => {
    },
    setComposer: () => {
    }
  };
  return /* @__PURE__ */ jsxRuntime.jsx(ChatSessionContext.Provider, { value: context, children: turn.role === "analyst" ? /* @__PURE__ */ jsxRuntime.jsx("div", { className: "w-fit max-w-full rounded-control border border-border bg-card px-3.5 py-2.5 whitespace-pre-wrap", children: turn.text }) : turn.role === "note" ? /* @__PURE__ */ jsxRuntime.jsx(NoteLine, { turn, onEvent: emit }) : turn.kind === "ask" ? /* @__PURE__ */ jsxRuntime.jsx(AskView, { turn, registry: resolved, onEvent: emit, now: context.now }) : /* @__PURE__ */ jsxRuntime.jsx(WebAnswer, { turn, chrome: false }) });
}
var BUTTON = "inline-flex size-7 shrink-0 items-center justify-center rounded-control text-muted-foreground hover:bg-accent hover:text-foreground";
function ConversationList({
  items,
  activeId,
  title = "Conversations",
  note,
  emptyState,
  onEvent,
  onClose,
  icons,
  now,
  className
}) {
  const [mounted] = React2__namespace.useState(() => Date.now());
  const clock = now ?? mounted;
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: ui.cn("@container flex h-full min-h-0 flex-col bg-chrome", className), children: [
    /* @__PURE__ */ jsxRuntime.jsxs("header", { className: "flex h-10 shrink-0 items-center gap-2 border-b border-border pr-3 pl-3 @md:pl-6", children: [
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "min-w-0 truncate font-semibold", children: title }),
      /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "ml-auto flex shrink-0 items-center gap-0.5", children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          "button",
          {
            type: "button",
            onClick: () => onEvent?.({ type: "new-conversation" }),
            "aria-label": "New conversation",
            title: "New conversation",
            className: BUTTON,
            children: icons?.newChat ?? "+"
          }
        ),
        onClose ? /* @__PURE__ */ jsxRuntime.jsx("button", { type: "button", onClick: onClose, "aria-label": "Close the session", title: "Close", className: BUTTON, children: icons?.close ?? "\xD7" }) : null
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "min-h-0 flex-1 overflow-y-auto", children: items.length ? /* @__PURE__ */ jsxRuntime.jsx("ul", { className: "m-0 flex list-none flex-col p-0", children: items.map((item) => {
      const when = item.at ? relativeTime(item.at, clock) : void 0;
      const line = [when, item.meta].filter(Boolean).join(" \xB7 ");
      return /* @__PURE__ */ jsxRuntime.jsx("li", { className: "border-b border-border", children: /* @__PURE__ */ jsxRuntime.jsxs(
        "button",
        {
          type: "button",
          "aria-current": item.id === activeId ? "true" : void 0,
          onClick: () => onEvent?.({ type: "open-conversation", id: item.id }),
          className: ui.cn(
            "flex w-full min-w-0 flex-col items-start gap-0.5 px-3 py-2 text-left hover:bg-accent/40 @md:px-6",
            item.id === activeId && "bg-secondary"
          ),
          children: [
            /* @__PURE__ */ jsxRuntime.jsx("span", { className: "w-full truncate font-semibold", children: item.title || "Untitled" }),
            line ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "w-full truncate text-sm text-muted-foreground", children: line }) : null
          ]
        }
      ) }, item.id);
    }) }) : emptyState ?? /* @__PURE__ */ jsxRuntime.jsx("p", { className: "m-0 px-3 py-6 text-center text-muted-foreground", children: "No conversations yet" }) }),
    note ? /* @__PURE__ */ jsxRuntime.jsx("div", { className: "shrink-0 border-t border-border px-3 py-2 text-sm text-muted-foreground @md:px-6", children: note }) : null
  ] });
}

// src/protocol/events.ts
var EVENT_TYPES = [
  "prompt",
  "reply",
  "skip",
  "change",
  "action",
  "scope",
  "open",
  "template",
  "refine",
  "rate",
  "stop",
  "retry",
  "open-run",
  "setting",
  "readout",
  "copy",
  "toggle-steps",
  "remove-context",
  "history",
  "new-conversation",
  "open-conversation"
];

// src/protocol/validate.ts
var ASK_IDS = new Set(blocks.ASK_KINDS);
var BLOCK_IDS = new Set(blocks.ANSWER_KINDS);
var STAGE_IDS = new Set(STAGES.map((s) => s.id));
var FLOW_IDS = new Set(FLOWS.map((f) => f.id));
var PATTERN_BY = new Map(PATTERNS.map((p) => [p.id, p.blocks]));
var ASK_STATES = /* @__PURE__ */ new Set(["pending", "answered", "skipped", "superseded", "expired"]);
var ANSWER_STATES = /* @__PURE__ */ new Set(["running", "partial", "complete", "cannot", "error", "stopped"]);
var STEP_STATES = /* @__PURE__ */ new Set(["done", "running", "pending", "failed", "waiting", "retrying", "stopped"]);
var notIso = (value) => value !== void 0 && (typeof value !== "string" || Number.isNaN(Date.parse(value)));
var CARRIED = {
  scope: (a) => !!a.envelope?.scope?.length,
  method: (a) => !!a.envelope?.method,
  caveat: (a) => !!a.envelope?.caveats?.length,
  trace: (a) => !!a.trace?.length
};
var ANYWHERE = /* @__PURE__ */ new Set(["narrative", "citations", "alert"]);
function checkPattern(turn, issues) {
  if (!turn.pattern) return;
  const expected = PATTERN_BY.get(turn.pattern);
  if (!expected) return;
  const present = new Set(turn.blocks.map((b) => b.kind));
  for (const kind of expected) {
    const carried = CARRIED[kind];
    const has = carried ? carried(turn) : present.has(kind);
    if (!has) {
      issues.push({
        level: "warning",
        turn: turn.id,
        message: `Pattern "${turn.pattern}" expects "${kind}", which this answer does not have.`
      });
    }
  }
  for (const kind of present) {
    if (!expected.includes(kind) && !ANYWHERE.has(kind)) {
      issues.push({
        level: "warning",
        turn: turn.id,
        message: `Block "${kind}" is not part of pattern "${turn.pattern}".`
      });
    }
  }
}
function validate(spec, options = {}) {
  const issues = [];
  const error = (message, turn) => issues.push({ level: "error", turn, message });
  const asks = /* @__PURE__ */ new Set([...ASK_IDS, ...options.extraAsks ?? []]);
  const blocks = /* @__PURE__ */ new Set([...BLOCK_IDS, ...options.extraBlocks ?? []]);
  if (typeof spec?.id !== "string" || !spec.id) error("The conversation has no id.");
  const controls = spec?.composer?.controls ?? [];
  const controlIds = /* @__PURE__ */ new Set();
  for (const control of controls) {
    if (!control?.id) error("A composer control has no id.");
    else if (controlIds.has(control.id)) error(`Composer control id "${control.id}" is used twice.`);
    else controlIds.add(control.id);
    if (!control?.options?.length) error(`Composer control "${control?.id}" has no options.`);
    else if (control.default !== void 0 && !control.options.some((o) => o.value === control.default)) {
      error(`Composer control "${control.id}" defaults to "${control.default}", which is not one of its options.`);
    }
  }
  const contextIds = /* @__PURE__ */ new Set();
  for (const chip of spec?.composer?.context ?? []) {
    if (!chip?.id) error("A composer context chip has no id.");
    else if (contextIds.has(chip.id)) error(`Composer context id "${chip.id}" is used twice.`);
    else contextIds.add(chip.id);
  }
  if (!Array.isArray(spec?.turns)) {
    error("The conversation has no turns array.");
    return issues;
  }
  const seen = /* @__PURE__ */ new Set();
  for (const turn of spec.turns) {
    const id = typeof turn?.id === "string" ? turn.id : void 0;
    if (!id) {
      error("A turn has no id.");
      continue;
    }
    if (seen.has(id)) error(`Turn id "${id}" is used twice.`, id);
    seen.add(id);
    if (turn.role === "analyst") {
      if (typeof turn.text !== "string" || !turn.text) error("An analyst turn has no text.", id);
      if (notIso(turn.at)) error(`at "${turn.at}" is not an ISO time.`, id);
      continue;
    }
    if (turn.role === "note") {
      if (typeof turn.text !== "string" || !turn.text) error("A note has no text.", id);
      if (turn.action && (!turn.action.id || !turn.action.label)) error("A note's action has no id or label.", id);
      continue;
    }
    if (turn.role !== "assistant") {
      error(`Unknown role "${turn.role}".`, id);
      continue;
    }
    if (turn.kind === "ask") {
      if (!STAGE_IDS.has(turn.stage)) error(`Unknown stage "${turn.stage}".`, id);
      if (!ASK_STATES.has(turn.state)) error(`Unknown ask state "${turn.state}".`, id);
      if (!asks.has(turn.ask?.kind)) error(`Unknown ask block "${turn.ask?.kind}".`, id);
      if (turn.answeredAt !== void 0 && Number.isNaN(Date.parse(turn.answeredAt))) {
        error(`answeredAt "${turn.answeredAt}" is not an ISO time.`, id);
      }
      if (turn.ask?.kind === "multistep") {
        for (const step of turn.ask.steps ?? []) {
          if (!asks.has(step.kind)) error(`Unknown ask block "${step.kind}" in step "${step.id}".`, id);
        }
      }
      continue;
    }
    if (turn.kind === "answer") {
      if (!ANSWER_STATES.has(turn.state)) error(`Unknown answer state "${turn.state}".`, id);
      if (turn.flow && !FLOW_IDS.has(turn.flow)) error(`Unknown flow "${turn.flow}".`, id);
      if (turn.pattern && !PATTERN_BY.has(turn.pattern)) error(`Unknown pattern "${turn.pattern}".`, id);
      if (notIso(turn.at)) error(`at "${turn.at}" is not an ISO time.`, id);
      if (notIso(turn.startedAt)) error(`startedAt "${turn.startedAt}" is not an ISO time.`, id);
      const stepIds = /* @__PURE__ */ new Set();
      for (const step of turn.trace ?? []) {
        if (!STEP_STATES.has(step?.state)) error(`Unknown step state "${step?.state}" on "${step?.label}".`, id);
        if (notIso(step?.startedAt)) error(`Step "${step.label}" startedAt "${step.startedAt}" is not an ISO time.`, id);
        if (step?.id) {
          if (stepIds.has(step.id)) error(`Step id "${step.id}" is used twice.`, id);
          stepIds.add(step.id);
        }
      }
      for (const action of turn.outcome?.actions ?? []) {
        if (!action?.id || !action.label) error("An outcome action has no id or label.", id);
      }
      if (!Array.isArray(turn.blocks)) {
        error("An answer has no blocks array.", id);
        continue;
      }
      for (const block of turn.blocks) {
        if (!blocks.has(block?.kind)) error(`Unknown block "${block?.kind}".`, id);
        else if (block.kind in CARRIED) {
          error(`"${block.kind}" is part of the answer, not a block: send it in the ${block.kind === "trace" ? `answer's "trace"` : "envelope"}.`, id);
        }
        if (block?.status !== void 0 && block.status !== "loading" && block.status !== "empty") {
          error(`Unknown block status "${block.status}".`, id);
        }
        if (block?.status === "empty" && !block.emptyText) {
          error(`An empty "${block.kind}" block does not say what is missing in emptyText.`, id);
        }
      }
      checkPattern(turn, issues);
      continue;
    }
    error(`Unknown assistant turn kind "${turn.kind}".`, id);
  }
  return issues;
}

Object.defineProperty(exports, "ANSWER_KINDS", {
  enumerable: true,
  get: function () { return blocks.ANSWER_KINDS; }
});
Object.defineProperty(exports, "ASK_KINDS", {
  enumerable: true,
  get: function () { return blocks.ASK_KINDS; }
});
Object.defineProperty(exports, "BLOCKS", {
  enumerable: true,
  get: function () { return blocks.BLOCKS; }
});
Object.defineProperty(exports, "ConfirmCard", {
  enumerable: true,
  get: function () { return blocks.ConfirmCard; }
});
Object.defineProperty(exports, "Placeholder", {
  enumerable: true,
  get: function () { return blocks.Placeholder; }
});
Object.defineProperty(exports, "SuggestionChips", {
  enumerable: true,
  get: function () { return blocks.SuggestionChips; }
});
Object.defineProperty(exports, "scriptLength", {
  enumerable: true,
  get: function () { return blocks.scriptLength; }
});
exports.ANSWER_INTENTS = ANSWER_INTENTS;
exports.ASK_INTENTS = ASK_INTENTS;
exports.BUILT_IN_ASKS = BUILT_IN_ASKS;
exports.BUILT_IN_ASK_TRAITS = BUILT_IN_ASK_TRAITS;
exports.BUILT_IN_BLOCKS = BUILT_IN_BLOCKS;
exports.BUILT_IN_BLOCK_TRAITS = BUILT_IN_BLOCK_TRAITS;
exports.ChatSession = ChatSession;
exports.ChatSessionCaret = ChatSessionCaret;
exports.ChatSessionFrame = ChatSessionFrame;
exports.ChatSessionTurn = ChatSessionTurn;
exports.CitationMarker = CitationMarker;
exports.ClarifyActions = ClarifyActions;
exports.ClarifyCard = ClarifyCard2;
exports.ClarifyCardGroup = ClarifyCardGroup;
exports.ClarifyFootnote = ClarifyFootnote;
exports.ConversationList = ConversationList;
exports.DEFAULT_ANSWER_ACTIONS = DEFAULT_ANSWER_ACTIONS;
exports.EVENT_TYPES = EVENT_TYPES;
exports.EmissionBody = EmissionBody;
exports.EmissionCard = EmissionCard;
exports.EmissionHeader = EmissionHeader;
exports.FLOWS = FLOWS;
exports.PATTERNS = PATTERNS;
exports.PatchError = PatchError;
exports.STAGES = STAGES;
exports.SessionAccess = SessionAccess;
exports.TemplatePicker = TemplatePicker;
exports.answerTime = answerTime;
exports.answerToPage = answerToPage;
exports.applyPatch = applyPatch;
exports.applyPatches = applyPatches;
exports.clockTime = clockTime;
exports.currentStep = currentStep;
exports.elapsedSince = elapsedSince;
exports.exchangesOf = exchangesOf;
exports.formatDuration = formatDuration;
exports.fromEventSource = fromEventSource;
exports.fromNdjson = fromNdjson;
exports.isLive = isLive;
exports.isRunning = isRunning;
exports.offsetScript = offsetScript;
exports.patchesOf = patchesOf;
exports.plainText = plainText;
exports.playScript = playScript;
exports.resolveRegistry = resolveRegistry;
exports.runOutcome = runOutcome;
exports.stepTime = stepTime;
exports.stopPatches = stopPatches;
exports.textDeltas = textDeltas;
exports.thinkingDeltas = thinkingDeltas;
exports.threadCounts = threadCounts;
exports.useChatSession = useChatSession;
exports.validate = validate;
//# sourceMappingURL=index.cjs.map
//# sourceMappingURL=index.cjs.map