import * as React from "react"
import { cn } from "@invana/ui"

/** One day of the calendar. */
export interface ActivityDay {
  /** The day, `YYYY-MM-DD`, read as UTC. */
  date: string
  /** How much happened — a count, never a share. `0` is a quiet day; `null` is a day with no record at all. */
  value: number | null
  /** A day that is more than how busy it was: a rule said no, or data left the boundary. */
  mark?: "refused" | "egress"
}

export interface ActivityCalendarProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Consecutive days, oldest first — a year is 371 (53 weeks). */
  days: ActivityDay[]
  /** What one unit is called in a cell's title — `query` makes "1,204 queries". */
  noun?: string
  /** Its plural, when it is not `noun` + "s". */
  nounPlural?: string
  /** What each cell's title says. Defaults to "12 Nov · 1,204 queries", and the mark. */
  dayLabel?: (day: ActivityDay) => string
  /** The day held open — drawn ringed. */
  pinned?: string | null
  /** Makes every recorded day a button: it receives the day's date, or `null` to let it go. */
  onPin?: (date: string | null) => void
  /**
   * The busy cells' fill, as a class. The day's level is the cell's opacity,
   * so one hue carries the whole calendar.
   * @default "bg-info"
   */
  fill?: string
  /** The first day of each column: `1` Monday (the default), `0` Sunday. */
  weekStart?: 0 | 1
  /** The less-to-more key under the grid. @default true */
  legend?: boolean
}

const MARK: Record<NonNullable<ActivityDay["mark"]>, string> = {
  refused: "bg-destructive",
  egress: "bg-warning",
}

/** Four levels above a quiet day, as the cell's opacity. */
const LEVELS = [0.3, 0.5, 0.75, 1]
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

const toDate = (iso: string) => new Date(`${iso}T00:00:00Z`)
const levelOf = (v: number, max: number) =>
  LEVELS[Math.min(LEVELS.length - 1, Math.floor((v / max) * LEVELS.length - 1e-9))]

/**
 * A year of activity, a cell a day: weeks run left to right, weekdays top to
 * bottom, and a busier day is a darker cell of one hue.
 *
 * Read for *when* something happened and *how steady it is* — quiet weeks,
 * bursts, a day something was refused — rather than for exact numbers, which
 * each cell's title carries. A quiet day (`0`) is a faint cell; a day with no
 * record (`null`) is hollow; a marked day takes a status colour, never a
 * darker one, so it is not mistaken for load. Levels are fixed quarters of the
 * busiest day shown.
 */
export const ActivityCalendar = React.forwardRef<HTMLDivElement, ActivityCalendarProps>(
  (
    {
      days,
      noun = "event",
      nounPlural,
      dayLabel,
      pinned,
      onPin,
      fill = "bg-info",
      weekStart = 1,
      legend = true,
      className,
      ...props
    },
    ref,
  ) => {
    const plural = nounPlural ?? `${noun}s`
    const max = React.useMemo(() => Math.max(1, ...days.map((d) => d.value ?? 0)), [days])
    const lead = days.length ? (toDate(days[0].date).getUTCDay() - weekStart + 7) % 7 : 0
    const weeks = Math.ceil((lead + days.length) / 7)
    const label =
      dayLabel ??
      ((d: ActivityDay) => {
        const when = toDate(d.date)
        const day = `${when.getUTCDate()} ${MONTHS[when.getUTCMonth()]}`
        const what =
          d.value == null ? "no record" : `${d.value.toLocaleString("en")} ${d.value === 1 ? noun : plural}`
        return `${day} · ${what}${d.mark ? ` · ${d.mark}` : ""}`
      })

    // A month is named over the first column whose first day falls in it.
    const months: { col: number; name: string }[] = []
    for (let col = 0; col < weeks; col++) {
      const first = days[Math.max(0, col * 7 - lead)]
      if (!first) continue
      const m = toDate(first.date).getUTCMonth()
      if (!months.length || MONTHS[m] !== months[months.length - 1].name) months.push({ col, name: MONTHS[m] })
    }
    // A month with under three columns before the next has no room for its name.
    const named = months.filter((m, i) => (months[i + 1]?.col ?? weeks) - m.col >= 3)
    const rows = weekStart === 1 ? ["Mon", "", "Wed", "", "Fri", "", ""] : ["", "Mon", "", "Wed", "", "Fri", ""]
    const grid = { gridTemplateColumns: `auto repeat(${weeks}, 10px)`, gridTemplateRows: `auto repeat(7, 10px)` }

    return (
      <div ref={ref} role="group" className={cn("inline-flex max-w-full flex-col gap-2 overflow-x-auto", className)} {...props}>
        <div className="grid gap-[2px] text-xs text-muted-foreground" style={grid}>
          {named.map((m) => (
            <span key={`${m.col}${m.name}`} className="whitespace-nowrap" style={{ gridColumn: m.col + 2, gridRow: 1 }}>
              {m.name}
            </span>
          ))}
          {rows.map((r, i) => (
            <span key={i} className="pr-1 leading-[10px]" style={{ gridColumn: 1, gridRow: i + 2 }}>
              {r}
            </span>
          ))}
          {days.map((d, i) => {
            const at = lead + i
            const place = { gridColumn: Math.floor(at / 7) + 2, gridRow: (at % 7) + 2 }
            const text = label(d)
            const cls = cn(
              "block size-[10px] rounded-[2px]",
              d.mark ? MARK[d.mark] : d.value == null ? "border border-border" : d.value === 0 ? "bg-border" : fill,
              pinned === d.date && "ring-1 ring-foreground ring-offset-1 ring-offset-background",
            )
            const opacity = d.mark || d.value == null || d.value === 0 ? undefined : levelOf(d.value, max)
            return onPin && d.value != null ? (
              <button
                key={d.date}
                type="button"
                title={text}
                aria-label={text}
                aria-pressed={pinned === d.date}
                className={cn(cls, "cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring")}
                style={{ ...place, opacity }}
                onClick={() => onPin(pinned === d.date ? null : d.date)}
              />
            ) : (
              <span key={d.date} title={text} className={cls} style={{ ...place, opacity }} />
            )
          })}
        </div>
        {legend ? (
          <div className="flex items-center gap-[2px] self-end text-xs text-muted-foreground">
            <span className="pr-1">Less</span>
            <span aria-hidden className="block size-[10px] rounded-[2px] bg-border" />
            {LEVELS.map((o) => (
              <span key={o} aria-hidden className={cn("block size-[10px] rounded-[2px]", fill)} style={{ opacity: o }} />
            ))}
            <span className="pl-1">More</span>
            {(["refused", "egress"] as const)
              .filter((k) => days.some((d) => d.mark === k))
              .map((k) => (
                <span key={k} className="flex items-center gap-1 pl-3">
                  <span aria-hidden className={cn("block size-[10px] rounded-[2px]", MARK[k])} />
                  {k}
                </span>
              ))}
          </div>
        ) : null}
      </div>
    )
  },
)
ActivityCalendar.displayName = "ActivityCalendar"
