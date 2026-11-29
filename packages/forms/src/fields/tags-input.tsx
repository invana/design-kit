'use client';
import * as React from 'react';
import { Tag, X } from 'lucide-react';
import { Badge, cn } from '@invana/ui';

export interface TagSuggestion {
  tag: string;
  /** How many things carry it, shown beside it. */
  count?: number;
}

export interface TagsInputProps {
  /** The text input's id, so a form label can point at it; one is made when omitted. */
  id?: string;
  /** The tags, in the order given; the component never sorts them. */
  value: string[];
  /** The tags after an add or a remove. */
  onChange: (tags: string[]) => void;
  /** Tags already in use, offered under the field; one already in `value` is not offered. */
  suggestions?: TagSuggestion[];
  /** What a tag must match; a typed tag that does not is refused, with `patternHint` under the field. */
  pattern?: RegExp;
  /** Why a tag was refused; "Not a tag" by default. */
  patternHint?: string;
  /** The most tags; the input is disabled once it is reached. */
  max?: number;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

/**
 * A field of short tags: each a chip with a remove button, then a text input.
 * Enter or a comma adds what is typed, Backspace on an empty input removes the
 * last tag, and a suggestion adds itself. A tag already there is ignored; one
 * that does not match `pattern` is refused and said so under the field. What
 * a tag means and whether to save it is the caller's.
 */
export const TagsInput: React.FC<TagsInputProps> = ({
  id: given,
  value,
  onChange,
  suggestions = [],
  pattern,
  patternHint = 'Not a tag',
  max,
  placeholder = 'Add a tag',
  disabled = false,
  className,
}) => {
  const generated = React.useId();
  const id = given ?? generated;
  const [text, setText] = React.useState('');
  const [refused, setRefused] = React.useState<string | null>(null);
  const full = max != null && value.length >= max;

  const add = (raw: string) => {
    const tag = raw.trim();
    if (!tag || value.includes(tag)) {
      setText('');
      return;
    }
    if (pattern && !pattern.test(tag)) {
      setRefused(`${patternHint}: ${tag}`);
      return;
    }
    setRefused(null);
    setText('');
    onChange([...value, tag]);
  };

  const remove = (tag: string) => onChange(value.filter((t) => t !== tag));

  const typed = text.trim().toLowerCase();
  const offered = suggestions.filter((s) => !value.includes(s.tag) && (!typed || s.tag.includes(typed)));

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <div
        className={cn(
          'flex min-h-control-md flex-wrap items-center gap-1 rounded-control border bg-background px-1.5 py-1',
          'focus-within:ring-2 focus-within:ring-ring',
          disabled && 'opacity-50',
        )}
      >
        {value.map((tag) => (
          <Badge key={tag} variant="outline" size="xs" className="gap-1 pr-0.5 font-normal">
            <Tag aria-hidden="true" className="size-3 text-muted-foreground" />
            {tag}
            <button
              type="button"
              aria-label={`Remove ${tag}`}
              disabled={disabled}
              onClick={() => remove(tag)}
              className="inline-flex size-4 items-center justify-center rounded-control text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X aria-hidden="true" className="size-3" />
            </button>
          </Badge>
        ))}
        <input
          id={id}
          type="text"
          value={text}
          disabled={disabled || full}
          placeholder={full ? `At most ${max}` : placeholder}
          aria-invalid={refused ? true : undefined}
          onChange={(e) => {
            setRefused(null);
            setText(e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ',') {
              e.preventDefault();
              add(text);
            } else if (e.key === 'Backspace' && !text && value.length) {
              remove(value[value.length - 1]);
            }
          }}
          onBlur={() => text.trim() && add(text)}
          className="min-w-24 flex-1 bg-transparent px-1 text-base outline-none placeholder:text-muted-foreground"
        />
      </div>
      {refused ? (
        <span role="alert" className="text-sm text-destructive">
          {refused}
        </span>
      ) : null}
      {offered.length && !full && !disabled ? (
        <div className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
          <span>In use:</span>
          {offered.map((s) => (
            <button
              key={s.tag}
              type="button"
              onClick={() => add(s.tag)}
              className="inline-flex h-control-xs items-center gap-1 rounded-control border px-1.5 text-foreground hover:bg-muted"
            >
              {s.tag}
              {s.count != null ? <span className="text-muted-foreground">{s.count}</span> : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
};
