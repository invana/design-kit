'use client';
import * as React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@invana/ui';

/** One slot of a fixed palette, such as the theme's categorical data colours. */
export interface PaletteSlot {
  /** What `value` holds when this slot is picked. */
  value: number;
  /** The slot's colour, any CSS colour (e.g. `var(--color-data-3)`). */
  color: string;
  /** Its accessible name, e.g. "Colour 3". */
  label: string;
  /** Who holds it, e.g. "NewsArticles"; shown in a list, a tooltip in a row. */
  note?: string;
  /** Drawn faded: in use elsewhere, still pickable. */
  dimmed?: boolean;
}

export interface PaletteSlotPickerProps {
  /** The palette's slots, in order. */
  slots: readonly PaletteSlot[];
  /** The picked slot's value. */
  value?: number;
  /** Called with the slot picked. */
  onChange?: (value: number) => void;
  /** `row`: swatches side by side, for a form. `list`: one line per slot with its note, for a popover. */
  layout?: 'row' | 'list';
  /** The group's accessible name, e.g. "Colour". */
  label?: string;
}

/**
 * Picks one slot of a fixed palette — no free colour. Each slot may say who holds it (`note`)
 * and may be drawn faded (`dimmed`) while staying pickable, so two things can share a slot on
 * purpose. A radio group: the arrow keys move between slots and pick, as radios do.
 */
export const PaletteSlotPicker: React.FC<PaletteSlotPickerProps> = ({
  slots,
  value,
  onChange,
  layout = 'row',
  label = 'Colour',
}) => {
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const focusAt = slots.findIndex((s) => s.value === value);

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (step === undefined) return;
    e.preventDefault();
    const next = (i + step + slots.length) % slots.length;
    refs.current[next]?.focus();
    onChange?.(slots[next].value);
  };

  return (
    <div role="radiogroup" aria-label={label} className={cn('flex', layout === 'row' ? 'items-center gap-1' : 'flex-col gap-0.5')}>
      {slots.map((slot, i) => {
        const on = slot.value === value;
        const common = {
          ref: (el: HTMLButtonElement | null) => {
            refs.current[i] = el;
          },
          type: 'button' as const,
          role: 'radio',
          'aria-checked': on,
          'aria-label': slot.note ? `${slot.label}, ${slot.note}` : slot.label,
          tabIndex: on || (focusAt < 0 && i === 0) ? 0 : -1,
          onClick: () => onChange?.(slot.value),
          onKeyDown: (e: React.KeyboardEvent) => onKeyDown(e, i),
        };
        const dot = (size: string) => (
          <span
            aria-hidden="true"
            className={cn(
              'shrink-0 rounded-full',
              size,
              on && 'ring-2 ring-primary ring-offset-2 ring-offset-popover',
              slot.dimmed && !on && 'opacity-55',
            )}
            style={{ background: slot.color }}
          />
        );
        if (layout === 'row') {
          return (
            <button
              key={slot.value}
              {...common}
              title={slot.note ?? slot.label}
              className="flex size-8 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {dot('size-5')}
            </button>
          );
        }
        return (
          <button
            key={slot.value}
            {...common}
            className={cn(
              'flex h-8 items-center gap-2.5 rounded-control px-2 text-left',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              on ? 'bg-accent font-semibold' : 'hover:bg-accent/60',
            )}
          >
            {dot('size-4')}
            <span className={cn('flex-1 truncate', !slot.note && 'text-muted-foreground')}>{slot.note ?? 'free'}</span>
            {on ? <Check aria-hidden="true" className="size-3.5 shrink-0" /> : null}
          </button>
        );
      })}
    </div>
  );
};
