import * as React from "react"

import {
  SearchCards,
  SearchDialog,
  SearchDialogInput,
  SearchFilters,
  SearchFooter,
  SearchGroup,
  SearchItem,
  SearchList,
  readSearchPrefix,
  type SearchCard,
  type SearchFilterItem,
  type SearchHint,
} from "./search-dialog"

/**
 * The search sheet with its shortcuts: `SearchDialog` and its pieces, wired. The host passes data
 * and callbacks; the palette owns every key and writes its own footer from what is switched on.
 *
 *     <SearchPalette open={open} onOpenChange={setOpen}
 *       query={q} onQueryChange={setQ}
 *       filters={filters} filter={kind} onFilterChange={setKind}
 *       cards={recent} groups={groups} preview={<SearchPreview … />}
 *       onSelect={(value, { newTab }) => go(value, newTab)} onPin={pin} />
 *
 * | Key                | Does                                              | Shown when            |
 * |--------------------|---------------------------------------------------|-----------------------|
 * | Tab · Shift+Tab    | the next or previous filter, from the input       | there are filters     |
 * | 1–9                | chooses that card, while nothing is typed         | there are cards       |
 * | ← →                | moves between the cards                           | there are cards       |
 * | ⌘↵ · ⌘-click       | chooses with `newTab`                             | always                |
 * | ⌘D                 | `onPin` with the highlighted `value`              | `onPin` is passed     |
 * | `b:` typed first   | the filter whose `prefix` is `b:`                 | a filter has a prefix |
 * | ⌫ in an empty input| clears the filter                                 | a filter is chosen    |
 *
 * Want no shortcuts, or different ones? Build on `SearchDialog` and its pieces instead.
 */

/** A row of a group: a `SearchItem` without its `onSelect`, which the palette owns. */
export interface SearchPaletteRow {
  value: string
  title: string
  icon?: React.ElementType
  color?: string
  detail?: string
  meta?: React.ReactNode
  /** The Top hit: taller, a larger icon. */
  top?: boolean
  disabled?: boolean
}

export interface SearchPaletteGroup {
  heading: string
  items: SearchPaletteRow[]
  /** A line under the heading, for a group with nothing in it yet: `Pages you open show here.` */
  note?: React.ReactNode
}

export interface SearchPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Read to screen readers as the sheet's name. */
  label?: string
  className?: string
  /** The typed text, without any filter prefix. */
  query: string
  onQueryChange: (query: string) => void
  placeholder?: string
  /** The first is the unfiltered one (`All`); choosing any other shows its chip in the input. */
  filters: SearchFilterItem[]
  filter: string
  onFilterChange: (filter: string) => void
  /** Jump back in: the first nine take the keys 1–9. */
  cards?: SearchCard[]
  cardsHeading?: React.ReactNode
  groups: SearchPaletteGroup[]
  /** Drawn when no group has a row. */
  empty?: React.ReactNode
  /** The highlighted row's preview: a `SearchPreview`. */
  preview?: React.ReactNode
  /** The highlighted card or row, by its `value`; leave both out if the host draws no preview. */
  value?: string
  onValueChange?: (value: string) => void
  /** A card or row was chosen; `newTab` when ⌘ or Ctrl was held. */
  onSelect: (value: string, how: { newTab: boolean }) => void
  /**
   * Pass it to switch ⌘D on and show its hint. Return `false` for a row that cannot be pinned,
   * and ⌘D is left to the browser.
   */
  onPin?: (value: string) => void | boolean
  /** Hints of the host's own, after the palette's: `b:` Boards only. */
  hints?: SearchHint[]
  /** At the footer's right: `14 results`. */
  aside?: React.ReactNode
}

export function SearchPalette({
  open,
  onOpenChange,
  label,
  className,
  query,
  onQueryChange,
  placeholder,
  filters,
  filter,
  onFilterChange,
  cards = [],
  cardsHeading,
  groups,
  empty,
  preview,
  value,
  onValueChange,
  onSelect,
  onPin,
  hints = [],
  aside,
}: SearchPaletteProps) {
  const [own, setOwn] = React.useState("")
  const newTab = React.useRef(false)
  const active = value ?? own
  // A closed palette starts the next time on the first row, not on the last one highlighted.
  const [wasOpen, setWasOpen] = React.useState(open)
  if (open !== wasOpen) {
    setWasOpen(open)
    if (!open) setOwn("")
  }
  const choose = (next: string) => {
    setOwn(next)
    onValueChange?.(next)
  }
  const pick = (picked: string) => {
    const how = { newTab: newTab.current }
    newTab.current = false
    onSelect(picked, how)
  }

  const numbered = cards.slice(0, 9).map((c, i) => ({ ...c, shortcut: c.shortcut ?? String(i + 1) }))

  // While nothing is typed in this palette, a card's number chooses it.
  const latest = React.useRef({ cards: numbered, onSelect })
  React.useEffect(() => {
    latest.current = { cards: numbered, onSelect }
  })
  React.useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const input = (e.target as HTMLElement).closest('[role="dialog"]')?.querySelector<HTMLInputElement>("[cmdk-input]")
      const card = latest.current.cards.find((c) => c.shortcut === e.key)
      if (!card || input?.value !== "") return
      e.preventDefault()
      latest.current.onSelect(card.value, { newTab: false })
    }
    window.addEventListener("keydown", onKey, true)
    return () => window.removeEventListener("keydown", onKey, true)
  }, [open])

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const mod = e.metaKey || e.ctrlKey
    const onTabs = (e.target as HTMLElement).closest('[role="tablist"]')
    newTab.current = e.key === "Enter" && mod
    if (mod && e.key.toLowerCase() === "d" && onPin && active) {
      if (onPin(active) !== false) e.preventDefault()
    } else if (e.key === "Tab" && filters.length > 1 && !onTabs) {
      e.preventDefault()
      const at = filters.findIndex((f) => f.value === filter)
      onFilterChange(filters[(at + (e.shiftKey ? -1 : 1) + filters.length) % filters.length].value)
    } else if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && !onTabs) {
      const row = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('[data-slot="search-card"]'))
      const at = row.findIndex((c) => c.getAttribute("data-selected") === "true")
      const input = e.currentTarget.querySelector<HTMLInputElement>("[cmdk-input]")
      if (at < 0 || input?.value !== "") return
      e.preventDefault()
      const to = row[Math.min(row.length - 1, Math.max(0, at + (e.key === "ArrowRight" ? 1 : -1)))]
      choose(to.getAttribute("data-value") ?? "")
    }
  }

  const onText = (text: string) => {
    const read = readSearchPrefix(text, filters)
    if (read) {
      onFilterChange(read.filter)
      onQueryChange(read.query)
    } else onQueryChange(text)
  }

  const unfiltered = filters[0]?.value
  const chosen = filter !== unfiltered ? filters.find((f) => f.value === filter) : undefined
  const keys: SearchHint[] = [
    { keys: numbered.length ? ["↑", "↓", "←", "→"] : ["↑", "↓"], label: "Move" },
    { keys: ["↵"], label: "Open" },
    ...(filters.length > 1 ? [{ keys: ["Tab"], label: "Next filter" }] : []),
    ...(numbered.length
      ? [{ keys: numbered.length > 1 ? ["1", String(numbered.length)] : ["1"], label: "Jump" }]
      : []),
    { keys: ["⌘↵"], label: "New tab" },
    ...(onPin ? [{ keys: ["⌘D"], label: "Pin" }] : []),
    ...(chosen ? [{ keys: ["⌫"], label: "Remove the filter" }] : []),
    ...hints,
  ]

  return (
    <SearchDialog
      open={open}
      onOpenChange={onOpenChange}
      label={label}
      className={className}
      value={active}
      onValueChange={choose}
      onKeyDown={onKeyDown}
      onClickCapture={(e) => {
        newTab.current = e.metaKey || e.ctrlKey
      }}
    >
      <SearchDialogInput
        value={query}
        onValueChange={onText}
        placeholder={placeholder}
        chip={chosen ? { label: chosen.label, icon: chosen.icon } : null}
        onChipRemove={() => unfiltered !== undefined && onFilterChange(unfiltered)}
      />
      {filters.length > 1 ? <SearchFilters items={filters} value={filter} onValueChange={onFilterChange} /> : null}
      <SearchList
        header={
          <SearchCards
            heading={cardsHeading}
            aside={numbered.length > 1 ? `1–${numbered.length}` : numbered.length ? "1" : undefined}
            items={numbered}
            onSelect={pick}
          />
        }
        empty={empty}
        preview={preview}
      >
        {groups.map((g) => (
          <SearchGroup key={g.heading} heading={g.heading}>
            {g.note ? <p className="px-4 py-2 text-sm text-muted-foreground">{g.note}</p> : null}
            {g.items.map((item) => (
              <SearchItem key={item.value} {...item} match={query || undefined} onSelect={pick} />
            ))}
          </SearchGroup>
        ))}
      </SearchList>
      <SearchFooter hints={keys} aside={aside} />
    </SearchDialog>
  )
}
