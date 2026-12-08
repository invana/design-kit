'use client';
import * as React from 'react';
import { Plus, X } from 'lucide-react';
import { Button, cn, SegmentedControl } from '@invana/ui';

import { Input } from '../components/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/select';

/** How a condition compares a property with its value. */
export type ConditionOp = 'eq' | 'ne' | 'lt' | 'lte' | 'gt' | 'gte' | 'in' | 'contains';

/** One comparison: a property, an op, and the value (a list for `in`). */
export interface ConditionFilter {
  property: string;
  op: ConditionOp;
  value: unknown;
}

/** A filter, or a group: `all` holds when every condition in it holds, `any` when one does. */
export type Condition = ConditionFilter | { all: Condition[] } | { any: Condition[] };

/** A property a condition may read, and the ops its values take. */
export interface ConditionProperty {
  name: string;
  /** The ops it takes, in the order offered; the first is picked for a new condition. */
  ops: ConditionOp[];
  /** How its value is typed: a number is sent as one, a boolean is picked. Text when left out. */
  kind?: 'text' | 'number' | 'boolean';
}

export interface ConditionBuilderProps {
  /** The condition; `null` is none. A lone filter shows inside an All group. */
  value: Condition | null;
  /** The condition after an edit; `null` once the last filter is removed. */
  onChange: (next: Condition | null) => void;
  /** What a condition may read; a filter on a property not here shows the name as given. */
  properties: ConditionProperty[];
  /** Names the outer group for assistive tech: `airport conditions`. */
  label: string;
  /** Why a filter does not fit, by its path: its index in each group from the outer one, as `1.2`. */
  errors?: Record<string, string>;
  /** Levels of groups, the outer one counted; Add a group is off at the last. */
  maxDepth?: number;
  /** Filters in all; both Add buttons are off once it is reached. */
  maxLeaves?: number;
  disabled?: boolean;
  className?: string;
}

type Group = { all: Condition[] } | { any: Condition[] };

const OP_LABELS: Record<ConditionOp, string> = {
  eq: '=',
  ne: '≠',
  lt: '<',
  lte: '≤',
  gt: '>',
  gte: '≥',
  in: 'in',
  contains: 'contains',
};

const isGroup = (c: Condition): c is Group => 'all' in c || 'any' in c;
const childrenOf = (g: Group): Condition[] => ('all' in g ? g.all : g.any);
const regroup = (g: Group, children: Condition[]): Group => ('all' in g ? { all: children } : { any: children });
const leafCount = (c: Condition): number => (isGroup(c) ? childrenOf(c).reduce((n, one) => n + leafCount(one), 0) : 1);

/** Each filter's and each inner group's number in reading order, by path (`1.2`), for their labels. */
function numbered(root: Condition): {
  filters: Map<string, number>;
  groups: Map<string, number>;
} {
  const filters = new Map<string, number>();
  const groups = new Map<string, number>();
  const walk = (c: Condition, path: number[]) => {
    if (!isGroup(c)) {
      filters.set(path.join('.'), filters.size + 1);
      return;
    }
    if (path.length) groups.set(path.join('.'), groups.size + 1);
    childrenOf(c).forEach((one, i) => walk(one, [...path, i]));
  };
  walk(root, []);
  return { filters, groups };
}

/** The text a value is edited as: a list joined by commas. */
function shown(value: unknown): string {
  if (Array.isArray(value)) return value.map(String).join(', ');
  return value === undefined || value === null ? '' : String(value);
}

/** Typed text as the value ``op`` sends: a list for ``in``, numbers for a ``number`` property. */
function parsed(text: string, op: ConditionOp, kind: ConditionProperty['kind']): unknown {
  const one = (part: string): unknown => {
    const trimmed = part.trim();
    return kind === 'number' && trimmed !== '' && !Number.isNaN(Number(trimmed)) ? Number(trimmed) : trimmed;
  };
  return op === 'in'
    ? text
        .split(',')
        .map(one)
        .filter((v) => v !== '')
    : one(text);
}

/** ``value`` kept across an op change: into ``in`` it becomes a list, out of it its first item. */
function carried(value: unknown, from: ConditionOp, to: ConditionOp): unknown {
  if (to === 'in' && from !== 'in') return value === '' || value === undefined ? [] : [value];
  if (from === 'in' && to !== 'in') return Array.isArray(value) ? (value[0] ?? '') : value;
  return value;
}

/** A value's text box: it keeps what is typed, so `3.` or `DE,` stay as written until they parse. */
function ValueInput({
  value,
  op,
  kind,
  label,
  disabled,
  onChange,
}: {
  value: unknown;
  op: ConditionOp;
  kind: ConditionProperty['kind'];
  label: string;
  disabled?: boolean;
  onChange: (value: unknown) => void;
}) {
  const [text, setText] = React.useState(() => shown(value));
  if (kind === 'boolean' && op !== 'in') {
    return (
      <Select
        value={value === true ? 'true' : value === false ? 'false' : ''}
        onValueChange={(v) => onChange(v === 'true')}
        disabled={disabled}
      >
        <SelectTrigger triggerSize="sm" aria-label={label} className="w-[200px]">
          <SelectValue placeholder="Pick one" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="true">true</SelectItem>
          <SelectItem value="false">false</SelectItem>
        </SelectContent>
      </Select>
    );
  }
  return (
    <Input
      inputSize="sm"
      aria-label={label}
      className="w-[200px]"
      value={text}
      disabled={disabled}
      placeholder={op === 'in' ? 'a, b, c' : 'value'}
      inputMode={kind === 'number' && op !== 'in' ? 'decimal' : undefined}
      onChange={(event) => {
        setText(event.target.value);
        onChange(parsed(event.target.value, op, kind));
      }}
    />
  );
}

/** The ghost × that removes a filter, a group or the whole condition. */
function RemoveButton({ label, disabled, onClick }: { label: string; disabled?: boolean; onClick: () => void }) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
    >
      <X />
    </Button>
  );
}

/**
 * A condition on one type's properties, built as a tree: a group matches **All** (every condition in
 * it holds) or **Any** (one does), and holds filters and groups of its own, to `maxDepth` levels and
 * `maxLeaves` filters in all. Each filter is a property, an op its values take, and a value; `in`
 * takes a comma-separated list. A group whose last filter is removed goes with it, so no group is
 * ever empty; removing the last filter of the outer one leaves no condition (`null`).
 *
 * It knows nothing of models or databases: the caller names the properties and the ops each takes,
 * and passes back, by path, why a filter does not fit.
 */
export function ConditionBuilder({
  value,
  onChange,
  properties,
  label,
  errors = {},
  maxDepth = 3,
  maxLeaves = 20,
  disabled,
  className,
}: ConditionBuilderProps) {
  const root: Group = value === null ? { all: [] } : isGroup(value) ? value : { all: [value] };
  const full = leafCount(root) >= maxLeaves;
  const byName = new Map(properties.map((p) => [p.name, p]));
  const numbers = numbered(root);

  const fresh = (): ConditionFilter => {
    const first = properties[0];
    return {
      property: first?.name ?? '',
      op: first?.ops[0] ?? 'eq',
      value: '',
    };
  };

  /** ``group`` drawn at ``path``, its edits handed to ``replace`` (``null`` removes it). */
  const renderGroup = (group: Group, path: number[], replace: (next: Group | null) => void): React.ReactNode => {
    const depth = path.length + 1;
    const children = childrenOf(group);
    const name = depth === 1 ? label : `group ${numbers.groups.get(path.join('.'))}`;
    const set = (next: Condition[]) => replace(next.length ? regroup(group, next) : null);
    const at = (i: number) => (next: Condition | null) =>
      set(next === null ? children.filter((_, j) => j !== i) : children.map((one, j) => (j === i ? next : one)));
    const every = 'all' in group;

    return (
      <div
        role="group"
        aria-label={name}
        className="flex flex-col gap-1.5 rounded-control border border-l-2 border-border border-l-primary bg-card py-2 pl-3 pr-2.5"
      >
        <div className="flex items-center gap-2">
          <SegmentedControl
            size="xs"
            aria-label={`${name}: match`}
            value={every ? 'all' : 'any'}
            readOnly={disabled}
            onValueChange={(match) => replace(match === 'all' ? { all: children } : { any: children })}
            options={[
              { value: 'all', label: 'All' },
              { value: 'any', label: 'Any' },
            ]}
          />
          <span className="text-sm text-muted-foreground">
            {every ? 'every condition below holds' : 'at least one holds'}
          </span>
          <span className="grow" />
          <RemoveButton label={`Remove ${name}`} disabled={disabled} onClick={() => replace(null)} />
        </div>
        {children.map((child, i) =>
          isGroup(child) ? (
            <React.Fragment key={i}>{renderGroup(child, [...path, i], at(i))}</React.Fragment>
          ) : (
            <React.Fragment key={i}>{renderFilter(child, [...path, i], at(i))}</React.Fragment>
          ),
        )}
        <div className="flex gap-1.5">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={disabled || full}
            onClick={() => set([...children, fresh()])}
          >
            <Plus /> Add a condition
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={disabled || full || depth >= maxDepth}
            onClick={() => set([...children, { all: [fresh()] }])}
          >
            <Plus /> Add a group
          </Button>
        </div>
      </div>
    );
  };

  const renderFilter = (filter: ConditionFilter, path: number[], replace: (next: Condition | null) => void) => {
    const n = numbers.filters.get(path.join('.'));
    const property = byName.get(filter.property);
    // An op the property does not take still shows, so a refused filter reads as written.
    const ops = property?.ops.includes(filter.op) ? property.ops : [filter.op, ...(property?.ops ?? [])];
    const error = errors[path.join('.')];
    return (
      <div
        className={cn(
          'flex flex-wrap items-center gap-2 rounded-control border px-1.5 py-1',
          error ? 'border-destructive' : 'border-transparent',
        )}
      >
        <Select
          value={filter.property}
          disabled={disabled}
          onValueChange={(name) => {
            const next = byName.get(name);
            const op = next && !next.ops.includes(filter.op) ? (next.ops[0] ?? filter.op) : filter.op;
            replace({ property: name, op, value: op === 'in' ? [] : '' });
          }}
        >
          <SelectTrigger
            triggerSize="sm"
            aria-label={`condition ${n} property: ${filter.property}`}
            className="w-[140px]"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {!property && <SelectItem value={filter.property}>{filter.property}</SelectItem>}
            {properties.map((p) => (
              <SelectItem key={p.name} value={p.name}>
                {p.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={filter.op}
          disabled={disabled}
          onValueChange={(op) =>
            replace({
              ...filter,
              op: op as ConditionOp,
              value: carried(filter.value, filter.op, op as ConditionOp),
            })
          }
        >
          <SelectTrigger
            triggerSize="sm"
            aria-label={`condition ${n} operator: ${OP_LABELS[filter.op]}`}
            className="w-[90px]"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {ops.map((op) => (
              <SelectItem key={op} value={op}>
                {OP_LABELS[op]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <ValueInput
          key={`${filter.property}:${filter.op}`}
          value={filter.value}
          op={filter.op}
          kind={property?.kind}
          label={`condition ${n} value`}
          disabled={disabled}
          onChange={(next) => replace({ ...filter, value: next })}
        />
        <RemoveButton label={`Remove condition ${n}`} disabled={disabled} onClick={() => replace(null)} />
        {error && (
          <span role="alert" className="text-sm text-destructive">
            {error}
          </span>
        )}
      </div>
    );
  };

  return <div className={cn('flex flex-col', className)}>{renderGroup(root, [], (next) => onChange(next))}</div>;
}
