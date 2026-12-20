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
  SearchSuggested,
  readSearchPrefix,
  type SearchCard,
  type SearchFilterItem,
  type SearchHint,
  type SearchSuggestion,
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
 * | Tab · Shift+Tab    | the next or previous filter, from the input       | never (the filter row is on screen) |
 * | 1–9                | chooses that card, while nothing is typed         | there are cards       |
 * | ← →                | moves between the cards                           | never (Move shows ↑ ↓) |
 * | ⌘↵ · ⌘-click       | chooses with `newTab`                             | always, except the resting footer (nothing typed, cards shown) |
 * | ⌘D                 | `onPin` with the highlighted `value`              | `onPin` is passed, and no text is typed |
 * | `b:` typed first   | the filter whose `prefix` is `b:`                 | a filter has a prefix |
 * | ⌫ in an empty input| clears the filter                                 | a filter is chosen    |
 *
 * With text typed and no filter chosen the footer shows only `↵ Open` and `⌘↵ New tab`.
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
  /** On the heading's right: `Sort: Recent ▾`. */
  aside?: React.ReactNode
  /** A line under the heading, for a group with nothing in it yet: `Pages you open show here.` */
  note?: React.ReactNode
}

/** The Suggested row: things to do next, drawn as one row of chips above the groups. */
export interface SearchPaletteSuggested {
  heading: React.ReactNode
  items: SearchSuggestion[]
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
  /** On the cards' heading, right: `1–4 while nothing is typed`. Default: the number keys and when they work. */
  cardsAside?: React.ReactNode
  /** Where the search looks, at the input's right: `<SearchScope label="In airways" onClick={…} />`, or any node. */
  scope?: React.ReactNode
  /** Suggested actions as one row of chips, between the cards and the groups. Chosen through `onSelect`. */
  suggested?: SearchPaletteSuggested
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
  cardsAside,
  scope,
  suggested,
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
  // Nothing typed, no filter: the sheet is a place to go back to, so the footer says where Enter goes.
  const resting = !query && !chosen && numbered.length > 0
  // Text typed, no filter: only what Enter does; the rest is on the resting and filtered footers.
  const typed = query !== "" && !chosen
  const activeTitle =
    numbered.find((c) => c.value === active)?.title ?? groups.flatMap((g) => g.items).find((r) => r.value === active)?.title
  const keys: SearchHint[] = chosen
    ? [
        ...(chosen.prefix ? [{ keys: [chosen.prefix], label: `or click ${chosen.label} to filter` }] : []),
        { keys: ["⌫"], label: "Remove the filter" },
        { keys: ["↑"], label: "from the first row: the filter row, then", then: ["←", "→"] },
        ...hints,
      ]
    : typed
    ? [
        { keys: ["↵"], label: "Open" },
        { keys: ["⌘↵"], label: "New tab" },
      ]
    : [
        { keys: ["↑", "↓"], label: "Move" },
        { keys: ["↵"], label: resting && activeTitle ? `Back to ${activeTitle}` : "Open" },
        ...(numbered.length
          ? [{ keys: numbered.length > 1 ? ["1", "…", String(numbered.length)] : ["1"], label: "Jump" }]
          : []),
        ...(resting ? [] : [{ keys: ["⌘↵"], label: "New tab" }]),
        ...hints,
        ...(onPin ? [{ keys: ["⌘D"], label: "Pin" }] : []),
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
        trailing={scope}
        onChipRemove={() => unfiltered !== undefined && onFilterChange(unfiltered)}
      />
      {filters.length > 1 ? <SearchFilters items={filters} value={filter} onValueChange={onFilterChange} /> : null}
      <SearchList
        header={
          numbered.length ? <SearchCards
            heading={cardsHeading}
            aside={cardsAside ?? (numbered.length > 1 ? `1–${numbered.length} while nothing is typed` : numbered.length ? "1 while nothing is typed" : undefined)}
            items={numbered}
            onSelect={pick}
          /> : undefined
        }
        empty={empty}
        preview={preview}
      >
        {suggested ? <SearchSuggested heading={suggested.heading} items={suggested.items} onSelect={pick} /> : null}
        {groups.map((g) => (
          <SearchGroup key={g.heading} heading={g.heading} aside={g.aside}>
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
