'use strict';

var ui = require('@invana/ui');
var editor = require('@invana/editor');
var jsxRuntime = require('react/jsx-runtime');
var React6 = require('react');
var tables = require('@invana/tables');
var blocks = require('@invana/blocks');
var forms = require('@invana/forms');
var lucideReact = require('lucide-react');
var reactDom = require('react-dom');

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

var React6__namespace = /*#__PURE__*/_interopNamespace(React6);

// src/panels/data.tsx
function JsonPanel({ options }) {
  const value = typeof options.value === "string" ? options.value : JSON.stringify(options.value, null, 2);
  return /* @__PURE__ */ jsxRuntime.jsx(editor.CodeBlock, { language: "json", value, maxHeight: options.maxHeight, className: "border-0" });
}
function CodePanel({ options }) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    editor.CodeBlock,
    {
      language: options.language ?? "plain",
      value: options.value,
      maxHeight: options.maxHeight,
      showLineNumbers: options.showLineNumbers,
      className: "border-0"
    }
  );
}
function ExchangePanel({ options }) {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex flex-col gap-2", children: options.blocks.map((block, i) => /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-1", children: [
    /* @__PURE__ */ jsxRuntime.jsx(ui.Eyebrow, { children: block.label }),
    /* @__PURE__ */ jsxRuntime.jsx(editor.CodeBlock, { language: block.language ?? "plain", value: block.value })
  ] }, i)) });
}
var LEVELS = ["error", "warn", "info", "debug"];
var offset = (ms) => `${(ms / 1e3).toFixed(3)}s`;
var took = (ms) => ms == null ? "\u2014" : ms < 1e3 ? `${ms}ms` : `${(ms / 1e3).toFixed(1)}s`;
function KindBadge({ kind, level }) {
  if (level === "error")
    return /* @__PURE__ */ jsxRuntime.jsx(ui.Badge, { variant: "destructive", size: "xs", children: kind });
  if (level === "warn")
    return /* @__PURE__ */ jsxRuntime.jsx(ui.Badge, { variant: "soft", tone: "warning", size: "xs", children: kind });
  return /* @__PURE__ */ jsxRuntime.jsx(ui.Badge, { variant: "outline", tone: "muted", size: "xs", children: kind });
}
function StatusBadge({ status }) {
  if (status === "succeeded")
    return /* @__PURE__ */ jsxRuntime.jsx(ui.Badge, { variant: "soft", tone: "success", size: "xs", children: status });
  if (status === "failed")
    return /* @__PURE__ */ jsxRuntime.jsx(ui.Badge, { variant: "destructive", size: "xs", children: status });
  return /* @__PURE__ */ jsxRuntime.jsx(ui.Badge, { variant: "outline", tone: "muted", size: "xs", children: status.replace("_", " ") });
}
function EventsPanel(props) {
  return props.options.layout === "tree" ? /* @__PURE__ */ jsxRuntime.jsx(EventTree, { ...props }) : /* @__PURE__ */ jsxRuntime.jsx(EventLog, { ...props });
}
function EventLog({ panel, options, onAction }) {
  const { selectAction, hideTask } = options;
  const columns = React6__namespace.useMemo(
    () => [
      {
        id: "at",
        accessorKey: "atMs",
        header: "t",
        size: 84,
        meta: { mono: true, align: "right" },
        cell: ({ getValue }) => offset(getValue())
      },
      {
        id: "kind",
        accessorKey: "kind",
        header: "Kind",
        size: 132,
        cell: ({ row }) => /* @__PURE__ */ jsxRuntime.jsx(KindBadge, { kind: row.original.kind, level: row.original.level })
      },
      ...hideTask ? [] : [
        {
          id: "task",
          accessorKey: "task",
          header: "Task",
          size: 150,
          meta: { mono: true },
          cell: ({ getValue }) => getValue() ?? "\u2014"
        }
      ],
      {
        id: "took",
        accessorKey: "tookMs",
        header: "Took",
        size: 72,
        meta: { mono: true, align: "right" },
        cell: ({ getValue }) => took(getValue())
      },
      { id: "message", accessorKey: "message", header: "Detail", size: 360, enableSorting: false }
    ],
    [hideTask]
  );
  const levels = React6__namespace.useMemo(() => LEVELS.filter((l) => options.events.some((e) => e.level === l)), [options.events]);
  const filters = React6__namespace.useMemo(
    () => [
      { id: "kind", label: "kind" },
      ...hideTask ? [] : [{ id: "task", label: "task" }],
      { id: "level", label: "level", options: levels, match: (e, picked) => picked.includes(e.level) }
    ],
    [hideTask, levels]
  );
  return /* @__PURE__ */ jsxRuntime.jsx(
    tables.PaginatedTable,
    {
      columns,
      data: options.events,
      density: "compact",
      seamless: true,
      filters,
      searchColumns: hideTask ? ["message"] : ["task", "message"],
      searchPlaceholder: hideTask ? "Search detail\u2026" : "Search task or detail\u2026",
      noun: "events",
      pageSize: options.pageSize ?? 25,
      pageSizeOptions: [25, 50, 100],
      onRowClick: selectAction ? (e) => e.task && onAction(selectAction, { panelId: panel.id, value: e.task }) : void 0
    }
  );
}
function treeOf(options) {
  const tasks = options.tasks ?? [];
  const row = (t) => ({
    id: t.key,
    name: t.key,
    atMs: t.startMs,
    tookMs: t.durationMs,
    summary: t.summary ?? "",
    status: t.status,
    task: t.key,
    children: [
      ...options.events.filter((e) => e.task === t.key).sort((a, b) => a.atMs - b.atMs).map((e) => ({
        id: e.id,
        name: e.kind,
        atMs: e.atMs,
        tookMs: e.tookMs,
        summary: e.message,
        event: e,
        task: t.key
      })),
      ...tasks.filter((c) => c.parent === t.key).map(row)
    ]
  });
  return tasks.filter((t) => !t.parent).map(row);
}
function troublePaths(options) {
  const parent = new Map((options.tasks ?? []).map((t) => [t.key, t.parent]));
  const open = {};
  for (const e of options.events.filter((ev) => ev.level === "error" || ev.level === "warn")) {
    open[e.id] = true;
    for (let k = e.task; k; k = parent.get(k)) open[k] = true;
  }
  return open;
}
var resolve = (next, old) => typeof next === "function" ? next(old) : next;
var TREE_COLUMNS = [
  {
    id: "name",
    accessorKey: "name",
    header: "Task / event",
    size: 260,
    cell: ({ row }) => row.original.event ? /* @__PURE__ */ jsxRuntime.jsx(KindBadge, { kind: row.original.event.kind, level: row.original.event.level }) : /* @__PURE__ */ jsxRuntime.jsx("span", { className: "font-mono", children: row.original.name })
  },
  {
    id: "status",
    header: "Status",
    size: 100,
    cell: ({ row }) => row.original.status ? /* @__PURE__ */ jsxRuntime.jsx(StatusBadge, { status: row.original.status }) : "\u2014"
  },
  {
    id: "at",
    accessorKey: "atMs",
    header: "t",
    size: 84,
    meta: { mono: true, align: "right" },
    cell: ({ getValue }) => {
      const v = getValue();
      return v == null ? "\u2014" : offset(v);
    }
  },
  {
    id: "took",
    accessorKey: "tookMs",
    header: "Took",
    size: 72,
    meta: { mono: true, align: "right" },
    cell: ({ getValue }) => took(getValue())
  },
  { id: "summary", accessorKey: "summary", header: "Detail", size: 360, enableSorting: false }
];
function EventTree({ panel, options, onAction }) {
  const tree = React6__namespace.useMemo(() => treeOf(options), [options]);
  const roots = React6__namespace.useMemo(() => Object.fromEntries(tree.map((r) => [r.id, true])), [tree]);
  const [expanded, setExpanded] = React6__namespace.useState(roots);
  const { selectAction } = options;
  return /* @__PURE__ */ jsxRuntime.jsx(
    tables.DataTable,
    {
      columns: TREE_COLUMNS,
      data: tree,
      density: "compact",
      seamless: true,
      getSubRows: (r) => r.children,
      getRowId: (r) => r.id,
      expanded,
      onExpandedChange: (next) => setExpanded(resolve(next, expanded)),
      canExpand: (r) => r.event?.fields != null,
      enableSorting: false,
      enableColumnVisibility: false,
      onRowClick: selectAction ? (r) => r.task && onAction(selectAction, { panelId: panel.id, value: r.task }) : void 0,
      toolbar: /* @__PURE__ */ jsxRuntime.jsxs(ui.ButtonGroup, { children: [
        /* @__PURE__ */ jsxRuntime.jsx(ui.Button, { size: "xs", variant: "outline", onClick: () => setExpanded(troublePaths(options)), children: "Open failures" }),
        /* @__PURE__ */ jsxRuntime.jsx(ui.Button, { size: "xs", variant: "outline", onClick: () => setExpanded(true), children: "Expand all" }),
        /* @__PURE__ */ jsxRuntime.jsx(ui.Button, { size: "xs", variant: "outline", onClick: () => setExpanded({}), children: "Collapse all" })
      ] }),
      renderExpanded: (r) => r.event?.fields ? /* @__PURE__ */ jsxRuntime.jsx(ui.PropertyList, { labelWidth: 80, children: Object.entries(r.event.fields).map(([label, value]) => /* @__PURE__ */ jsxRuntime.jsx(ui.PropertyRow, { label, mono: true, children: value }, label)) }) : null
    }
  );
}
function BlockPanel({ panel, options, onAction }) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    blocks.Block,
    {
      spec: { kind: panel.kind, ...options },
      id: panel.id,
      state: panel.state,
      value: panel.value,
      onAction: (action, value) => (
        // An action the spec declares arrives by its own id, as every panel's does.
        action === "action" ? onAction(String(value), { panelId: panel.id }) : onAction(action, { panelId: panel.id, value })
      )
    }
  );
}
var BLOCK_PANELS = Object.fromEntries(blocks.BLOCKS.map((b) => [b.id, BlockPanel]));
function SpecChip({
  chip,
  onAction
}) {
  if (chip.world)
    return /* @__PURE__ */ jsxRuntime.jsx(ui.WorldChip, { world: chip.world, variant: "board", onAction: onAction && ((id) => onAction(id)) });
  if (chip.bound)
    return /* @__PURE__ */ jsxRuntime.jsx(ui.BoundChip, { bound: chip.bound, swatch: chip.swatch });
  return /* @__PURE__ */ jsxRuntime.jsx(
    ui.Badge,
    {
      variant: chip.variant ?? "outline",
      tone: chip.tone === "running" || chip.tone === "error" ? void 0 : chip.tone,
      size: "sm",
      children: chip.label
    }
  );
}
function SpecChips({
  chips,
  onAction
}) {
  if (!chips?.length) return null;
  return /* @__PURE__ */ jsxRuntime.jsx(jsxRuntime.Fragment, { children: chips.map((chip, i) => /* @__PURE__ */ jsxRuntime.jsx(SpecChip, { chip, onAction }, i)) });
}
function SpecAction({
  action,
  onAction,
  icons,
  ctx
}) {
  const switchId = React6__namespace.useId();
  const optionLabel = (option) => action.optionLabels?.[option] ?? option;
  if (action.options?.length && action.menu) {
    const Trigger = action.icon ? icons[action.icon] : void 0;
    return /* @__PURE__ */ jsxRuntime.jsxs(ui.DropdownMenu, { children: [
      /* @__PURE__ */ jsxRuntime.jsx(ui.DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntime.jsx(
        ui.Button,
        {
          variant: action.variant ?? "outline",
          size: Trigger ? "icon-sm" : "sm",
          disabled: action.disabled,
          "aria-label": action.label ?? action.id,
          children: Trigger ? /* @__PURE__ */ jsxRuntime.jsx(Trigger, {}) : action.label
        }
      ) }),
      /* @__PURE__ */ jsxRuntime.jsx(ui.DropdownMenuContent, { align: "end", children: action.options.map((option) => /* @__PURE__ */ jsxRuntime.jsx(ui.DropdownMenuItem, { onSelect: () => onAction(action.id, { ...ctx, option }), children: optionLabel(option) }, option)) })
    ] });
  }
  if (action.options?.length && action.picker) {
    return /* @__PURE__ */ jsxRuntime.jsxs(
      forms.Select,
      {
        value: action.value,
        disabled: action.disabled,
        onValueChange: (option) => onAction(action.id, { ...ctx, option }),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx(forms.SelectTrigger, { triggerSize: "sm", className: "w-auto gap-2", "aria-label": action.label ?? action.id, children: /* @__PURE__ */ jsxRuntime.jsx(forms.SelectValue, {}) }),
          /* @__PURE__ */ jsxRuntime.jsx(forms.SelectContent, { children: action.options.map((option) => /* @__PURE__ */ jsxRuntime.jsx(forms.SelectItem, { value: option, children: optionLabel(option) }, option)) })
        ]
      }
    );
  }
  if (action.options?.length) {
    return /* @__PURE__ */ jsxRuntime.jsx(
      ui.ToggleGroup,
      {
        type: "single",
        size: "sm",
        value: action.value,
        disabled: action.disabled,
        onValueChange: (option) => option && onAction(action.id, { ...ctx, option }),
        children: action.options.map((option) => /* @__PURE__ */ jsxRuntime.jsx(ui.ToggleGroupItem, { value: option, children: optionLabel(option) }, option))
      }
    );
  }
  const Icon = action.icon ? icons[action.icon] : void 0;
  const iconOnly = !action.label && Icon;
  if (action.pressed != null) {
    return /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "flex items-center gap-1.5", children: [
      /* @__PURE__ */ jsxRuntime.jsx(forms.Label, { htmlFor: switchId, className: "font-normal", children: action.label ?? action.id }),
      /* @__PURE__ */ jsxRuntime.jsx(
        forms.Switch,
        {
          id: switchId,
          checked: action.pressed,
          disabled: action.disabled,
          onCheckedChange: (pressed) => onAction(action.id, { ...ctx, pressed })
        }
      )
    ] });
  }
  return /* @__PURE__ */ jsxRuntime.jsxs(
    ui.Button,
    {
      variant: action.variant ?? "outline",
      size: iconOnly ? "icon-sm" : "sm",
      disabled: action.disabled,
      "aria-label": iconOnly ? action.id : void 0,
      onClick: () => onAction(action.id, ctx),
      children: [
        Icon ? /* @__PURE__ */ jsxRuntime.jsx(Icon, {}) : null,
        action.label
      ]
    }
  );
}
function SpecActions({
  actions,
  onAction,
  icons,
  ctx
}) {
  if (!actions?.length) return null;
  return /* @__PURE__ */ jsxRuntime.jsx(jsxRuntime.Fragment, { children: actions.map((action) => /* @__PURE__ */ jsxRuntime.jsx(
    SpecAction,
    {
      action,
      onAction,
      icons,
      ctx
    },
    action.id
  )) });
}
function LogPanel({ options }) {
  const columns = options.columnTemplate ?? "48px 44px 132px minmax(0,1fr)";
  return /* @__PURE__ */ jsxRuntime.jsx(ui.Terminal, { columnTemplate: columns, children: options.lines.map((line, i) => /* @__PURE__ */ jsxRuntime.jsx(
    ui.TerminalLine,
    {
      level: line.level,
      columns: [
        line.time ?? "",
        line.level ? line.level.toUpperCase() : "",
        line.source ?? "",
        line.message
      ]
    },
    i
  )) });
}
function ListPanel({ panel, options, onAction, icons }) {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex flex-col", children: options.items.map((item, i) => {
    const Icon = item.icon ? icons[item.icon] : void 0;
    const clickable = Boolean(item.action);
    return /* @__PURE__ */ jsxRuntime.jsxs(
      ui.Item,
      {
        size: "xs",
        className: ui.cn(
          "flex-nowrap gap-2 border-b border-border/55 last:border-b-0",
          clickable && "cursor-pointer"
        ),
        onClick: clickable ? () => onAction(item.action, { panelId: panel.id, itemId: item.id }) : void 0,
        children: [
          item.tone || Icon ? /* @__PURE__ */ jsxRuntime.jsxs(ui.ItemMedia, { children: [
            item.tone ? /* @__PURE__ */ jsxRuntime.jsx(ui.StatusDot, { tone: item.tone, size: "md" }) : null,
            Icon ? /* @__PURE__ */ jsxRuntime.jsx(Icon, { className: "size-3.5 text-muted-foreground" }) : null
          ] }) : null,
          /* @__PURE__ */ jsxRuntime.jsx(ui.ItemContent, { className: "min-w-0", children: /* @__PURE__ */ jsxRuntime.jsx(ui.ItemTitle, { className: ui.cn("w-auto min-w-0", item.mono && "font-mono"), children: /* @__PURE__ */ jsxRuntime.jsx("span", { className: "min-w-0 truncate", children: item.title }) }) }),
          item.meta || item.chip ? /* @__PURE__ */ jsxRuntime.jsxs(ui.ItemActions, { className: "min-w-0 shrink justify-end", children: [
            item.meta ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "max-w-[16ch] truncate font-mono text-sm text-muted-foreground", children: item.meta }) : null,
            item.chip ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "shrink-0", children: /* @__PURE__ */ jsxRuntime.jsx(SpecChip, { chip: item.chip }) }) : null
          ] }) : null
        ]
      },
      item.id ?? i
    );
  }) });
}
function ParamsPanel({ panel, options, onAction }) {
  const emit = options.changeAction;
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex flex-col", children: options.params.map((param) => /* @__PURE__ */ jsxRuntime.jsx(
    forms.ParamRow,
    {
      name: param.name,
      type: param.type,
      source: param.source,
      value: param.value,
      note: param.note,
      invalid: param.invalid,
      disabled: param.disabled,
      onSourceChange: emit ? (source) => onAction(emit, {
        panelId: panel.id,
        param: { name: param.name, source, value: param.value }
      }) : void 0,
      onValueChange: emit ? (value) => onAction(emit, {
        panelId: panel.id,
        param: { name: param.name, source: param.source, value }
      }) : void 0
    },
    param.name
  )) });
}
var TEXT_TONE = {
  default: "text-foreground",
  muted: "text-muted-foreground",
  success: "text-success",
  warning: "text-warning",
  error: "text-destructive",
  info: "text-info"
};
function TextPanel({ panel, options, onAction, icons }) {
  const body = /* @__PURE__ */ jsxRuntime.jsx("p", { className: ui.cn("text-sm", TEXT_TONE[options.tone ?? "muted"]), children: options.text });
  const content = options.callout ? /* @__PURE__ */ jsxRuntime.jsx(ui.Alert, { variant: options.tone === "error" ? "destructive" : "default", children: /* @__PURE__ */ jsxRuntime.jsx(ui.AlertDescription, { children: body }) }) : body;
  if (!options.actions?.length) return content;
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "min-w-0 flex-1", children: content }),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex shrink-0 items-center gap-1.5", children: /* @__PURE__ */ jsxRuntime.jsx(
      SpecActions,
      {
        actions: options.actions,
        onAction,
        icons,
        ctx: { panelId: panel.id }
      }
    ) })
  ] });
}

// src/registry.ts
var BUILT_IN_PANELS = {
  json: JsonPanel,
  code: CodePanel,
  exchange: ExchangePanel,
  log: LogPanel,
  events: EventsPanel,
  list: ListPanel,
  params: ParamsPanel,
  text: TextPanel
};
function resolveRegistry(extra) {
  return { ...BLOCK_PANELS, ...BUILT_IN_PANELS, ...extra };
}
var PanelHeaderContext = React6__namespace.createContext({
  hasHeader: false,
  slot: null,
  expanded: false,
  setExpanded: null
});
function usePanelHeader() {
  const { hasHeader } = React6__namespace.useContext(PanelHeaderContext);
  return { hasHeader };
}
function PanelHeaderActions({ children }) {
  const { slot } = React6__namespace.useContext(PanelHeaderContext);
  return slot ? reactDom.createPortal(children, slot) : null;
}
function usePanelExpand() {
  const { expanded, setExpanded } = React6__namespace.useContext(PanelHeaderContext);
  return { expanded, setExpanded };
}
var RecordDescription = React6__namespace.forwardRef(
  ({ description, details, moreLabel = "More", lessLabel = "Less", className, ...props }, ref) => {
    const [expanded, setExpanded] = React6__namespace.useState(false);
    const [clipped, setClipped] = React6__namespace.useState(false);
    const lineRef = React6__namespace.useRef(null);
    React6__namespace.useLayoutEffect(() => {
      const el = lineRef.current;
      if (!el || expanded) return;
      const measure = () => setClipped(el.scrollWidth - el.clientWidth > 1);
      measure();
      const observer = new ResizeObserver(measure);
      observer.observe(el);
      return () => observer.disconnect();
    }, [expanded, description]);
    const hasMore = clipped || expanded || (details?.length ?? 0) > 0;
    return /* @__PURE__ */ jsxRuntime.jsxs(
      "div",
      {
        ref,
        className: ui.cn("flex flex-col gap-1 border-b border-border bg-card px-3 pb-2", className),
        ...props,
        children: [
          /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex min-w-0 items-baseline gap-2", children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              "p",
              {
                ref: lineRef,
                className: ui.cn(
                  "min-w-0 flex-1 text-sm text-muted-foreground",
                  expanded ? "whitespace-pre-line" : "truncate"
                ),
                children: description
              }
            ),
            hasMore ? /* @__PURE__ */ jsxRuntime.jsx(
              ui.Button,
              {
                type: "button",
                variant: "link",
                size: "sm",
                className: "h-auto shrink-0 p-0",
                "aria-expanded": expanded,
                onClick: () => setExpanded((open) => !open),
                children: expanded ? lessLabel : moreLabel
              }
            ) : null
          ] }),
          expanded && details?.length ? /* @__PURE__ */ jsxRuntime.jsx(ui.PropertyList, { labelWidth: 110, children: details.map((d, i) => /* @__PURE__ */ jsxRuntime.jsx(ui.PropertyRow, { label: d.label, mono: d.mono, children: d.value }, i)) }) : null
        ]
      }
    );
  }
);
RecordDescription.displayName = "RecordDescription";
var OP_SIGN = { add: "+", remove: "\u2212", change: "~" };
var OP_CLASS = {
  add: "text-success",
  remove: "text-destructive",
  change: "text-warning"
};
var StagedBar = React6__namespace.forwardRef(
  ({ items, onDiscard, onDiscardAll, hint, discardAllLabel = "Discard all", className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      ref,
      role: "region",
      "aria-label": "Staged changes",
      className: ui.cn(
        "flex min-h-control-md shrink-0 flex-wrap items-center gap-2 border-b border-border bg-primary/5 px-3 py-1",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "shrink-0 text-sm font-semibold", children: [
          items.length,
          " staged"
        ] }),
        items.map((item) => /* @__PURE__ */ jsxRuntime.jsxs(
          "span",
          {
            className: "inline-flex max-w-full items-center gap-1.5 border border-border bg-card px-1.5 py-0.5 text-xs",
            children: [
              /* @__PURE__ */ jsxRuntime.jsx("span", { className: ui.cn("font-mono", OP_CLASS[item.op] ?? "text-muted-foreground"), children: OP_SIGN[item.op] ?? item.op }),
              /* @__PURE__ */ jsxRuntime.jsx("span", { className: "truncate font-mono", children: item.name }),
              item.note != null ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "truncate text-muted-foreground", children: item.note }) : null,
              onDiscard ? /* @__PURE__ */ jsxRuntime.jsx(
                "button",
                {
                  type: "button",
                  "aria-label": "Discard this change",
                  className: "text-muted-foreground hover:text-foreground focus-visible:outline-none",
                  onClick: () => onDiscard(item.id),
                  children: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.X, { className: "size-3" })
                }
              ) : null
            ]
          },
          item.id
        )),
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "flex-1" }),
        onDiscardAll ? /* @__PURE__ */ jsxRuntime.jsx(ui.Button, { type: "button", variant: "ghost", size: "sm", onClick: onDiscardAll, children: discardAllLabel }) : null,
        hint != null ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "shrink-0 text-sm text-muted-foreground", children: hint }) : null
      ]
    }
  )
);
StagedBar.displayName = "StagedBar";
var BoardPatchError = class extends Error {
};
function onRows(rows, id, fn, hit) {
  return rows.map((row) => {
    if (!row.panels.some((p) => p.id === id)) return row;
    hit.found = true;
    return { ...row, panels: row.panels.map((p) => p.id === id ? fn(p) : p) };
  });
}
function patchPanel(panel, patch) {
  if (patch.op === "update-panel") {
    const { id, kind, options } = panel;
    return { ...blocks.applyBlockPatch(panel, { op: "set", fields: patch.fields }), id, kind, options };
  }
  try {
    return { ...panel, options: blocks.applyBlockPatch(panel.options ?? {}, patch.patch) };
  } catch (error) {
    if (error instanceof blocks.BlockPatchError) throw new BoardPatchError(`"patch-panel" on "${patch.panel}": ${error.message}`);
    throw error;
  }
}
function applyBoardPatch(spec, patch) {
  const loose = spec;
  const hit = { found: false };
  const fn = (panel) => patchPanel(panel, patch);
  const next = {
    ...loose,
    rows: onRows(loose.rows, patch.panel, fn, hit),
    ...loose.tabs ? { tabs: loose.tabs.map((tab) => ({ ...tab, rows: onRows(tab.rows, patch.panel, fn, hit) })) } : {}
  };
  if (!hit.found) throw new BoardPatchError(`"${patch.op}": no panel "${patch.panel}" on the board.`);
  return next;
}
function applyBoardPatches(spec, patches) {
  return patches.reduce(applyBoardPatch, spec);
}
var ExpandedPanelContext = React6__namespace.createContext(null);
function isDropped(panel) {
  return panel.absent?.reason === "unrecorded";
}
function UnknownPanel({ kind }) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "border border-dashed border-border p-3 text-sm text-muted-foreground", children: [
    "No renderer for panel kind ",
    /* @__PURE__ */ jsxRuntime.jsx("span", { className: "font-mono", children: kind }),
    ". Register one, or remove it from the spec."
  ] });
}
function Panel({
  panel,
  registry,
  onAction,
  icons,
  gap,
  fill
}) {
  const Renderer = registry[panel.kind];
  const [slot, setSlot] = React6__namespace.useState(null);
  const uid = React6__namespace.useId();
  const board = React6__namespace.useContext(ExpandedPanelContext);
  const expanded = board?.id === uid;
  const frameRef = React6__namespace.useRef(null);
  const toggleRef = React6__namespace.useRef(null);
  const [held, setHeld] = React6__namespace.useState(null);
  const setExpanded = React6__namespace.useCallback(
    (on) => {
      if (!board) return;
      const frame = frameRef.current;
      if (on) {
        setHeld(frame?.offsetHeight ?? null);
        frame?.requestFullscreen?.().catch(() => {
        });
      } else if (frame && document.fullscreenElement === frame) {
        document.exitFullscreen().catch(() => {
        });
      }
      board.set(on ? uid : null);
    },
    [board, uid]
  );
  const expandable = panel.title != null && (panel.expandable ?? Renderer?.expandable ?? false);
  React6__namespace.useEffect(() => {
    if (!expanded) return;
    const toggle = toggleRef.current;
    const frame = frameRef.current;
    frame?.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === "Escape" && !e.defaultPrevented) setExpanded(false);
    };
    let entered = document.fullscreenElement === frame;
    const onScreen = () => {
      if (document.fullscreenElement === frame) entered = true;
      else if (entered) setExpanded(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onScreen);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onScreen);
      if (frame && document.fullscreenElement === frame) document.exitFullscreen().catch(() => {
      });
      toggle?.focus({ preventScroll: true });
    };
  }, [expanded, setExpanded]);
  const body = panel.absent ? /* @__PURE__ */ jsxRuntime.jsx(ui.AbsenceNote, { reason: panel.absent.reason, label: panel.absent.label, children: panel.absent.note }) : panel.reading ? /* @__PURE__ */ jsxRuntime.jsx(PanelReading, { fill }) : panel.render ?? (Renderer ? /* @__PURE__ */ jsxRuntime.jsx(
    Renderer,
    {
      panel,
      options: panel.options ?? {},
      onAction,
      icons,
      gap
    }
  ) : /* @__PURE__ */ jsxRuntime.jsx(UnknownPanel, { kind: panel.kind }));
  const style = panel.width ? { width: panel.width, flexShrink: 0 } : { flexGrow: panel.grow ?? 1, flexBasis: 0, minWidth: 0 };
  const asideOf = () => panel.actions?.length ? /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "flex items-center gap-2", children: [
    panel.asideChip ? /* @__PURE__ */ jsxRuntime.jsx(SpecChip, { chip: panel.asideChip }) : panel.aside,
    /* @__PURE__ */ jsxRuntime.jsx(
      SpecActions,
      {
        actions: panel.actions,
        onAction,
        icons,
        ctx: { panelId: panel.id }
      }
    )
  ] }) : panel.asideChip ? /* @__PURE__ */ jsxRuntime.jsx(SpecChip, { chip: panel.asideChip }) : panel.aside;
  const hasHeader = panel.title != null;
  const header = React6__namespace.useMemo(
    () => ({ hasHeader, slot, expanded, setExpanded: board ? setExpanded : null }),
    [hasHeader, slot, expanded, board, setExpanded]
  );
  return /* @__PURE__ */ jsxRuntime.jsxs(PanelHeaderContext.Provider, { value: header, children: [
    expanded ? /* @__PURE__ */ jsxRuntime.jsx("div", { "aria-hidden": true, style: { ...style, height: held ?? void 0 } }) : null,
    /* @__PURE__ */ jsxRuntime.jsx(
      ui.PanelBox,
      {
        ref: frameRef,
        title: panel.title,
        aside: /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "flex items-center gap-2", children: [
          panel.mark ? /* @__PURE__ */ jsxRuntime.jsx(SpecChip, { chip: { label: MARK_LABEL[panel.mark], tone: "info" } }) : null,
          asideOf(),
          /* @__PURE__ */ jsxRuntime.jsx("span", { ref: setSlot, className: "flex items-center gap-0.5 empty:hidden" }),
          expandable || expanded ? /* @__PURE__ */ jsxRuntime.jsx(
            ui.Button,
            {
              ref: toggleRef,
              variant: "ghost",
              size: "icon-xs",
              "aria-label": expanded ? "Restore" : "Maximise",
              title: expanded ? "Restore (Esc)" : "Maximise",
              onClick: () => setExpanded(!expanded),
              children: expanded ? /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Minimize2, {}) : /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Maximize2, {})
            }
          ) : null
        ] }),
        footer: panel.footer != null && (panel.footerActions?.length || panel.footerWarning) ? /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: "min-w-0 flex-1 truncate", children: panel.footer }),
          panel.footerWarning ? /* @__PURE__ */ jsxRuntime.jsxs("span", { role: "status", className: "flex shrink-0 items-center gap-1 text-warning", children: [
            /* @__PURE__ */ jsxRuntime.jsx(lucideReact.TriangleAlert, { "aria-hidden": true, className: "size-3" }),
            panel.footerWarning
          ] }) : null,
          (panel.footerActions ?? []).map((action) => {
            const Icon = action.icon ? icons[action.icon] : void 0;
            return /* @__PURE__ */ jsxRuntime.jsxs(
              ui.Button,
              {
                variant: action.variant ?? "ghost",
                size: "xs",
                disabled: action.disabled,
                className: "-mr-1.5 text-xs",
                onClick: () => onAction(action.id, { panelId: panel.id }),
                children: [
                  Icon ? /* @__PURE__ */ jsxRuntime.jsx(Icon, {}) : null,
                  action.label ?? action.id
                ]
              },
              action.id
            );
          })
        ] }) : panel.footer,
        flush: panel.flush && !panel.reading || panel.absent != null,
        fill: fill || expanded,
        className: ui.cn(
          fill && "h-auto",
          panel.mark && "border-info",
          // Over the window, above the board; opaque even while a focused sibling recedes the rest.
          expanded && "fixed inset-0 z-50 h-auto rounded-none border-0 !opacity-100 outline-none"
        ),
        bodyClassName: ui.cn(expanded && "overflow-auto"),
        style: expanded ? void 0 : style,
        tabIndex: expanded ? -1 : void 0,
        role: expanded ? "dialog" : void 0,
        "aria-modal": expanded || void 0,
        "aria-label": expanded && typeof panel.title === "string" ? panel.title : void 0,
        "data-expanded": expanded ? "" : void 0,
        "data-focusable": "",
        "data-focused": panel.focus ? "" : void 0,
        "aria-current": panel.focus ? "step" : void 0,
        children: body
      }
    )
  ] });
}
var MARK_LABEL = { added: "Added", changed: "Changed" };
function PanelReading({ fill }) {
  return fill ? /* @__PURE__ */ jsxRuntime.jsx(ui.Skeleton, { className: "min-h-0 flex-1", "aria-label": "Reading" }) : /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-2", "aria-label": "Reading", children: [
    /* @__PURE__ */ jsxRuntime.jsx(ui.Skeleton, { className: "h-3 w-3/4" }),
    /* @__PURE__ */ jsxRuntime.jsx(ui.Skeleton, { className: "h-3 w-full" }),
    /* @__PURE__ */ jsxRuntime.jsx(ui.Skeleton, { className: "h-3 w-5/6" })
  ] });
}
function Row({
  row,
  gap,
  registry,
  onAction,
  icons
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      className: ui.cn(
        "flex min-w-0 items-stretch",
        row.fill && row.height == null && "min-h-board-fill flex-1",
        row.height != null && "shrink-0"
      ),
      style: { gap: row.gap ?? gap, height: row.height },
      children: row.panels.filter((panel) => !isDropped(panel)).map((panel, i) => /* @__PURE__ */ jsxRuntime.jsx(
        Panel,
        {
          panel,
          registry,
          onAction,
          icons,
          gap,
          fill: !!row.fill
        },
        panel.id ?? i
      ))
    }
  );
}
function Board({
  spec: given,
  onAction,
  registry: extraRegistry,
  icons = {},
  stream,
  onStreamEnd,
  onStreamError,
  className,
  ...props
}) {
  const { live: spec } = blocks.useStreamedSpec(given, stream, applyBoardPatches, {
    onEnd: onStreamEnd,
    onError: onStreamError
  });
  const registry = React6__namespace.useMemo(() => resolveRegistry(extraRegistry), [extraRegistry]);
  const gap = spec.gap ?? 12;
  const emit = React6__namespace.useCallback(
    (id, ctx) => onAction?.(id, ctx),
    [onAction]
  );
  const tabs = spec.tabs?.length ? spec.tabs : null;
  const inspector = spec.inspector;
  const [ownTab, setOwnTab] = React6__namespace.useState(spec.tab ?? tabs?.[0]?.id);
  const [expandedId, setExpandedId] = React6__namespace.useState(null);
  const expandedPanel = React6__namespace.useMemo(() => ({ id: expandedId, set: setExpandedId }), [expandedId]);
  const activeTab = spec.tabAction ? spec.tab ?? tabs?.[0]?.id : ownTab;
  const body = (rows, flush) => /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      "data-focus-scope": "",
      className: ui.cn("flex min-h-0 flex-1 flex-col overflow-y-auto", !flush && "p-3"),
      style: { gap },
      children: rows.filter((row) => row.panels.some((panel) => !isDropped(panel))).map((row, i) => /* @__PURE__ */ jsxRuntime.jsx(
        Row,
        {
          row,
          gap,
          registry,
          onAction: emit,
          icons
        },
        row.id ?? i
      ))
    }
  );
  const main = tabs ? /* @__PURE__ */ jsxRuntime.jsx(
    ui.TabbedPanel,
    {
      className: "min-h-0 flex-1 border-0 bg-transparent shadow-none",
      bodyClassName: "flex min-h-0 flex-col",
      activeTab,
      onTabChange: (value) => spec.tabAction ? emit(spec.tabAction, { option: value }) : setOwnTab(value),
      headerContent: spec.tabActions?.length ? /* @__PURE__ */ jsxRuntime.jsx(SpecActions, { actions: spec.tabActions, onAction: emit, icons }) : void 0,
      tabs: tabs.map((tab) => ({
        value: tab.id,
        label: tab.label,
        icon: tab.locked ? lucideReact.Lock : void 0,
        disabled: tab.locked,
        content: body(tab.rows, tab.flush)
      }))
    }
  ) : body(spec.rows);
  return /* @__PURE__ */ jsxRuntime.jsx(ExpandedPanelContext.Provider, { value: expandedPanel, children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: ui.cn("flex h-full min-h-0 w-full min-w-0 flex-col bg-background", className), ...props, children: [
    spec.header ? /* @__PURE__ */ jsxRuntime.jsx(SpecHeader, { header: spec.header, onAction: emit, icons }) : null,
    spec.header?.description != null || spec.header?.details?.length ? /* @__PURE__ */ jsxRuntime.jsx(RecordDescription, { description: spec.header.description, details: spec.header.details }) : null,
    spec.staged ? /* @__PURE__ */ jsxRuntime.jsx(SpecStaged, { staged: spec.staged, onAction: emit }) : null,
    inspector ? /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex min-h-0 flex-1", children: [
      /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex min-h-0 min-w-0 flex-1 flex-col", children: main }),
      /* @__PURE__ */ jsxRuntime.jsx(
        Board,
        {
          className: "border-l border-border",
          style: { width: inspector.width ?? 440, flexShrink: 0 },
          spec: {
            ...inspector.spec,
            inspector: void 0,
            header: inspector.spec.header && { size: "md", ...inspector.spec.header }
          },
          onAction: emit,
          registry: extraRegistry,
          icons
        }
      )
    ] }) : main
  ] }) });
}
function SpecStaged({
  staged,
  onAction
}) {
  const { discardAction, discardAllAction } = staged;
  return /* @__PURE__ */ jsxRuntime.jsx(
    StagedBar,
    {
      items: staged.items,
      hint: staged.hint,
      onDiscard: discardAction ? (id) => onAction(discardAction, { itemId: id }) : void 0,
      onDiscardAll: discardAllAction ? () => onAction(discardAllAction) : void 0
    }
  );
}
function SpecHeader({
  header,
  onAction,
  icons
}) {
  const last = header.crumbs.length - 1;
  const crumbs = header.crumbs.map((crumb, i) => {
    const action = header.crumbActions?.[i];
    if (i === last && header.crumbMenu) {
      const menu = header.crumbMenu;
      return /* @__PURE__ */ jsxRuntime.jsxs(ui.DropdownMenu, { children: [
        /* @__PURE__ */ jsxRuntime.jsxs(ui.DropdownMenuTrigger, { className: "inline-flex items-center gap-1 hover:text-primary focus-visible:outline-none", children: [
          crumb,
          /* @__PURE__ */ jsxRuntime.jsx(lucideReact.ChevronDown, { className: "size-3.5 text-muted-foreground" })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsxs(ui.DropdownMenuContent, { align: "start", className: "max-h-96 min-w-64 overflow-y-auto", children: [
          menu.placeholder ? /* @__PURE__ */ jsxRuntime.jsx("div", { className: "px-2 py-1 text-sm text-muted-foreground", children: menu.placeholder }) : null,
          menu.items.map((item) => /* @__PURE__ */ jsxRuntime.jsxs(
            ui.DropdownMenuItem,
            {
              onSelect: () => onAction(menu.action, { itemId: item.id }),
              className: ui.cn(item.id === menu.selected && "bg-accent"),
              children: [
                item.tone ? /* @__PURE__ */ jsxRuntime.jsx(ui.StatusDot, { tone: item.tone }) : null,
                /* @__PURE__ */ jsxRuntime.jsx("span", { className: "min-w-0 flex-1 truncate font-mono", children: item.label }),
                item.aside ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "font-mono text-sm text-muted-foreground tabular-nums", children: item.aside }) : null,
                item.id === menu.selected ? /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Check, { className: "size-3.5 text-primary" }) : /* @__PURE__ */ jsxRuntime.jsx("span", { className: "size-3.5" })
              ]
            },
            item.id
          ))
        ] })
      ] }, i);
    }
    return action ? /* @__PURE__ */ jsxRuntime.jsx(
      "button",
      {
        type: "button",
        className: "hover:text-primary hover:underline focus-visible:outline-none",
        onClick: () => onAction(action),
        children: crumb
      },
      i
    ) : crumb;
  });
  return /* @__PURE__ */ jsxRuntime.jsx(
    ui.RecordHeader,
    {
      size: header.size,
      tone: header.tone,
      crumbs,
      chips: /* @__PURE__ */ jsxRuntime.jsx(SpecChips, { chips: header.chips, onAction }),
      actions: /* @__PURE__ */ jsxRuntime.jsx(SpecActions, { actions: header.actions, onAction, icons })
    }
  );
}
function BoardPages({
  spec,
  onAction,
  registry,
  icons = {},
  empty,
  className
}) {
  const first = spec.pages[0]?.id ?? "";
  const named = spec.active === null ? "" : spec.active ?? first;
  const [ownActive, setOwnActive] = React6__namespace.useState(named);
  const active = spec.selectAction ? named : ownActive;
  const emit = React6__namespace.useCallback(
    (id, ctx) => onAction?.(id, ctx),
    [onAction]
  );
  const pages = React6__namespace.useMemo(
    () => spec.pages.map((page) => ({
      id: page.id,
      title: page.title,
      icon: page.icon ? icons[page.icon] : void 0,
      disabled: page.disabled,
      closable: page.closable,
      content: /* @__PURE__ */ jsxRuntime.jsx(
        Board,
        {
          spec: page.board,
          registry,
          icons,
          className: "h-full",
          onAction: (id, ctx) => emit(id, { ...ctx, pageId: page.id })
        }
      )
    })),
    [spec.pages, icons, registry, emit]
  );
  return /* @__PURE__ */ jsxRuntime.jsx(
    ui.Workbook,
    {
      pages,
      activeId: active,
      tabPosition: spec.tabPosition,
      pagerPosition: spec.pagerPosition,
      onSelect: (id) => {
        setOwnActive(id);
        if (spec.selectAction) emit(spec.selectAction, { pageId: id });
      },
      onAdd: spec.addAction ? () => emit(spec.addAction) : void 0,
      addLabel: spec.addLabel,
      empty,
      onClose: spec.closeAction ? (id) => emit(spec.closeAction, { pageId: id }) : void 0,
      className
    }
  );
}
var TONE = {
  muted: "text-muted-foreground",
  info: "text-info",
  success: "text-success",
  warning: "text-warning",
  destructive: "text-destructive"
};
var AttemptClock = React6__namespace.forwardRef(
  ({ rows, summary, className, ...props }, ref) => /* @__PURE__ */ jsxRuntime.jsxs("div", { ref, className: ui.cn("flex flex-col", className), ...props, children: [
    /* @__PURE__ */ jsxRuntime.jsxs(ui.Table, { density: "compact", children: [
      /* @__PURE__ */ jsxRuntime.jsx(ui.TableHeader, { children: /* @__PURE__ */ jsxRuntime.jsxs(ui.TableRow, { children: [
        /* @__PURE__ */ jsxRuntime.jsx(ui.TableHead, { className: "w-[7rem]", children: /* @__PURE__ */ jsxRuntime.jsx("span", { className: "sr-only", children: "what" }) }),
        /* @__PURE__ */ jsxRuntime.jsx(ui.TableHead, { className: "w-[6rem]", children: "started" }),
        /* @__PURE__ */ jsxRuntime.jsx(ui.TableHead, { className: "w-[5.5rem]", children: "took" }),
        /* @__PURE__ */ jsxRuntime.jsx(ui.TableHead, { children: "what happened" })
      ] }) }),
      /* @__PURE__ */ jsxRuntime.jsx(ui.TableBody, { children: rows.map((row, index) => {
        const tone = row.tone ? TONE[row.tone] : void 0;
        return /* @__PURE__ */ jsxRuntime.jsxs(ui.TableRow, { children: [
          /* @__PURE__ */ jsxRuntime.jsx(ui.TableCell, { className: ui.cn(tone, row.struck && "line-through"), children: row.label }),
          /* @__PURE__ */ jsxRuntime.jsx(ui.TableCell, { className: "font-mono tabular-nums text-muted-foreground", children: row.started }),
          /* @__PURE__ */ jsxRuntime.jsx(ui.TableCell, { className: ui.cn("font-mono tabular-nums", tone), children: row.took }),
          /* @__PURE__ */ jsxRuntime.jsx(
            ui.TableCell,
            {
              className: ui.cn(row.struck && ["line-through", tone]),
              children: row.what
            }
          )
        ] }, index);
      }) })
    ] }),
    summary != null ? /* @__PURE__ */ jsxRuntime.jsx("div", { className: "border-border border-t px-2.5 py-1.5 text-sm text-muted-foreground", children: summary }) : null
  ] })
);
AttemptClock.displayName = "AttemptClock";
function TracePanel({
  panel,
  options,
  onAction
}) {
  const step = (entry, key) => /* @__PURE__ */ jsxRuntime.jsx(
    ui.TraceStep,
    {
      seq: entry.seq,
      name: entry.name,
      description: entry.description,
      layer: entry.layer,
      role: entry.role,
      duration: entry.duration,
      note: entry.note,
      mark: entry.mark ? /* @__PURE__ */ jsxRuntime.jsx(ui.MarkChip, { tone: entry.markTone, children: entry.mark }) : void 0,
      palette: options.palette,
      depth: entry.depth,
      dim: entry.dim,
      struck: entry.struck,
      selected: entry.id != null && entry.id === options.selectedId,
      onSelect: options.selectAction && entry.id ? () => onAction(options.selectAction, {
        panelId: panel.id,
        stepId: entry.id
      }) : void 0
    },
    key
  );
  const draw = (entry, key) => {
    if (entry.kind === "gate")
      return /* @__PURE__ */ jsxRuntime.jsx(
        ui.TraceGate,
        {
          label: entry.label,
          note: entry.note,
          tone: entry.tone,
          edge: entry.edge
        },
        key
      );
    if (entry.kind === "loop")
      return /* @__PURE__ */ jsxRuntime.jsx(
        ui.TraceLoop,
        {
          label: entry.label,
          summary: entry.summary,
          tone: entry.tone,
          children: entry.rounds.map((round, i) => draw(round, `${key}-${i}`))
        },
        key
      );
    return step(entry, key);
  };
  return /* @__PURE__ */ jsxRuntime.jsx(ui.TraceList, { children: options.entries.map((entry, i) => draw(entry, `${i}`)) });
}
function TouchedPanel({ options }) {
  return /* @__PURE__ */ jsxRuntime.jsx(ui.TouchStrip, { items: options.items, palette: options.palette });
}
function AttemptsPanel({ options }) {
  return /* @__PURE__ */ jsxRuntime.jsx(AttemptClock, { rows: options.rows, summary: options.summary });
}
var RUN_PANELS = {
  trace: TracePanel,
  touched: TouchedPanel,
  attempts: AttemptsPanel,
  artifacts: ArtifactsPanel,
  lens: LensPanel,
  clarification: ClarificationPanel
};
function ArtifactsPanel({
  panel,
  options,
  onAction
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    ui.ArtifactTable,
    {
      files: options.files,
      onOpen: options.openAction ? (file) => onAction(options.openAction, {
        panelId: panel.id,
        itemId: String(file.digest ?? file.name)
      }) : void 0,
      onDownload: options.downloadAction ? (file) => onAction(options.downloadAction, {
        panelId: panel.id,
        itemId: String(file.digest ?? file.name)
      }) : void 0
    }
  );
}
function LensPanel({ panel, options, onAction }) {
  const pick = options.selectAction ? (lens) => onAction(options.selectAction, { panelId: panel.id, lens }) : void 0;
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex flex-col gap-2", children: options.sections.map((section) => /* @__PURE__ */ jsxRuntime.jsxs(
    ui.LayerSection,
    {
      layer: section.layer,
      summary: section.summary,
      palette: options.palette,
      count: section.count ?? section.participants?.length,
      dim: section.dim,
      children: [
        (section.participants ?? []).map((participant) => /* @__PURE__ */ jsxRuntime.jsx(
          ui.ParticipantRow,
          {
            address: participant.address,
            verdict: participant.verdict,
            note: participant.note
          },
          participant.address
        )),
        (section.rows ?? []).map((row) => /* @__PURE__ */ jsxRuntime.jsx(
          ui.LensRow,
          {
            name: row.name,
            narrows: row.narrows,
            usage: row.usage,
            palette: options.palette,
            selected: options.selected === row.name,
            onSelect: pick
          },
          row.name
        ))
      ]
    },
    section.layer
  )) });
}
function ClarificationPanel({
  options
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    ui.ExchangeRecord,
    {
      asker: options.asker,
      question: options.question,
      why: options.why,
      options: options.options,
      answerer: options.answerer,
      answer: options.answer,
      answerNote: options.answerNote
    }
  );
}

exports.ArtifactsPanel = ArtifactsPanel;
exports.AttemptClock = AttemptClock;
exports.AttemptsPanel = AttemptsPanel;
exports.BLOCK_PANELS = BLOCK_PANELS;
exports.BUILT_IN_PANELS = BUILT_IN_PANELS;
exports.BlockPanel = BlockPanel;
exports.Board = Board;
exports.BoardPages = BoardPages;
exports.BoardPatchError = BoardPatchError;
exports.ClarificationPanel = ClarificationPanel;
exports.CodePanel = CodePanel;
exports.EventsPanel = EventsPanel;
exports.ExchangePanel = ExchangePanel;
exports.JsonPanel = JsonPanel;
exports.LensPanel = LensPanel;
exports.ListPanel = ListPanel;
exports.LogPanel = LogPanel;
exports.PanelHeaderActions = PanelHeaderActions;
exports.ParamsPanel = ParamsPanel;
exports.RUN_PANELS = RUN_PANELS;
exports.RecordDescription = RecordDescription;
exports.SpecAction = SpecAction;
exports.SpecActions = SpecActions;
exports.SpecChip = SpecChip;
exports.SpecChips = SpecChips;
exports.StagedBar = StagedBar;
exports.TextPanel = TextPanel;
exports.TouchedPanel = TouchedPanel;
exports.TracePanel = TracePanel;
exports.applyBoardPatch = applyBoardPatch;
exports.applyBoardPatches = applyBoardPatches;
exports.resolveRegistry = resolveRegistry;
exports.usePanelExpand = usePanelExpand;
exports.usePanelHeader = usePanelHeader;
//# sourceMappingURL=index.cjs.map
//# sourceMappingURL=index.cjs.map