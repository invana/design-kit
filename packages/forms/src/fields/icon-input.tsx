'use client';
import * as React from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { Button, Popover, PopoverContent, PopoverTrigger, cn } from '@invana/ui';
import { Input } from '../components/input';

/** One icon a picker offers: its name and its outline drawn as one path on a 24×24 grid. */
export interface IconOption {
  /** What `value` holds when this icon is picked; also what search matches. */
  name: string;
  /** SVG path data on a 24×24 viewBox, stroked like an outline icon set (Lucide). */
  path: string;
}

export interface IconInputProps {
  /** The picked icon's name; unset when none is. */
  value?: string;
  /** Called with the picked name, or `undefined` when the clear action is used. */
  onChange?: (value: string | undefined) => void;
  /**
   * The icons to pick from, drawn from their paths. The caller owns the pictures, so the
   * picker and whatever draws the icon elsewhere show the same one. Without `icons` the
   * field is a plain text input for an icon name.
   */
  icons?: readonly IconOption[];
  /** What the trigger draws while no icon is picked (e.g. a default hexagon). */
  fallback?: IconOption;
  /** Label of an action that clears the pick (e.g. "Use the hexagon"); no action when absent. */
  clearLabel?: string;
  /** The trigger's accessible name, e.g. "Icon of airport". */
  label?: string;
  /** The search field's placeholder. */
  searchPlaceholder?: string;
  /** Controlled open state of the picker. */
  open?: boolean;
  /** Called when the picker opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** Initial open state when uncontrolled. */
  defaultOpen?: boolean;
  /** Classes on the trigger, e.g. a tint in the colour the icon is drawn in. */
  className?: string;
}

/** An icon drawn from its 24×24 path, in the current text colour. */
export function IconGlyph({ path, className }: { path: string; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('size-4.5 shrink-0', className)}
    >
      <path d={path} />
    </svg>
  );
}

const words = (text: string) => text.trim().toLowerCase().replaceAll('-', ' ');

/**
 * An icon field. Given `icons`, it is a picker: a trigger showing the picked icon (else the
 * `fallback`) opens a popover with a search, the icons in a grid, an optional clear action and
 * their count; a pick applies at once and closes it. Without `icons` it is a text input for an
 * icon name, with a two-letter preview.
 */
export const IconInput: React.FC<IconInputProps> = ({
  value,
  onChange,
  icons,
  fallback,
  clearLabel,
  label = 'Icon',
  searchPlaceholder = 'Find an icon',
  open,
  onOpenChange,
  defaultOpen,
  className,
}) => {
  const [query, setQuery] = React.useState('');
  const [openState, setOpenState] = React.useState(defaultOpen ?? false);
  const isOpen = open ?? openState;
  const setOpen = (next: boolean) => {
    if (open === undefined) setOpenState(next);
    onOpenChange?.(next);
    if (!next) setQuery('');
  };

  if (!icons) {
    return (
      <div className="flex items-center gap-2">
        <div className="flex size-control-md shrink-0 items-center justify-center rounded-control border bg-muted">
          {value ? value.slice(0, 2) : '–'}
        </div>
        <Input
          type="text"
          value={value ?? ''}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder="icon name"
          aria-label={label}
          className="h-control-md"
        />
      </div>
    );
  }

  const picked = icons.find((i) => i.name === value);
  const shown = picked ?? fallback;
  const found = icons.filter((i) => words(i.name).includes(words(query)));
  const pick = (next: string | undefined) => {
    onChange?.(next);
    setOpen(false);
  };

  return (
    <Popover open={isOpen} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={`${label}: ${picked?.name ?? 'none'}. Change it`}
          title="Change the icon"
          className={cn(
            'inline-flex h-control-md items-center gap-1 rounded-control border border-input bg-background px-2',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            className,
          )}
        >
          {shown ? <IconGlyph path={shown.path} /> : null}
          <ChevronDown aria-hidden="true" className="size-3 shrink-0 opacity-70" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="flex w-80 flex-col gap-2.5 p-3">
        <div className="flex items-center gap-2 rounded-control border border-input bg-card px-2.5">
          <Search aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="h-control-md border-0 px-0 shadow-none focus-visible:ring-0"
          />
        </div>
        {found.length ? (
          <div role="listbox" aria-label={label} className="grid grid-cols-7 gap-1">
            {found.map((icon) => {
              const on = icon.name === value;
              return (
                <button
                  key={icon.name}
                  type="button"
                  role="option"
                  aria-selected={on}
                  aria-label={icon.name}
                  title={icon.name}
                  onClick={() => pick(icon.name)}
                  className={cn(
                    'flex size-9 items-center justify-center rounded-control border',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    on ? 'border-primary bg-accent text-foreground' : 'border-border hover:bg-accent/60',
                  )}
                >
                  <IconGlyph path={icon.path} />
                </button>
              );
            })}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No icon matches “{query.trim()}”.</p>
        )}
        <div className="flex items-center gap-2 border-t border-border pt-2">
          {clearLabel ? (
            <Button variant="ghost" size="xs" disabled={value === undefined} onClick={() => pick(undefined)}>
              {clearLabel}
            </Button>
          ) : null}
          <span className="flex-1" />
          <span className="text-xs text-muted-foreground">
            {query.trim() ? `${found.length} of ${icons.length}` : icons.length} icons
          </span>
        </div>
      </PopoverContent>
    </Popover>
  );
};
