import * as React from "react"
import { Compass } from "lucide-react"

import {
  ConditionLines,
  DefinitionCard,
  Note,
  Under,
  type ConditionTree,
  type DefinitionAction,
  type TypeConditions,
} from "./definition"
import { PropertyRow } from "./property-list"
import { WORLD_LAND } from "./world-land"

export type { ConditionTree, DefinitionAction, TypeConditions }

/** A row's value and a muted note after it: `AirRoutes · NewsArticles` · `2 of 4 models`. */
export interface WorldFact {
  value: string
  /** Muted, after a ` · `. */
  note?: string
}

/** A box in degrees. A `west` east of its `east` crosses the antimeridian. */
export interface WorldBox {
  west: number
  south: number
  east: number
  north: number
}

/** Where the World is: a box (drawn on a small map), regions, or both. */
export interface WorldPlace {
  box?: WorldBox
  /** Region values, as the region field holds them: `["GB", "IE"]`. */
  regions?: string[]
  /** Muted, after the box or regions on the same line. */
  note?: string
  /** The field each type is read by, on a muted line of its own: `airport by country · route by origin_country`. */
  fields?: string
}

/** The World's time window, worded by the caller: `1 Oct – 31 Dec 2026`. */
export interface WorldTime {
  window: string
  /** Muted, after the window: `UTC`, `UTC · airport by opened`. */
  note?: string
  /** The field each type is read by, on a muted line of its own. */
  fields?: string
}

/** Why the World cannot answer, shown before its rows. */
export interface WorldWarning {
  /** `broken`: a field it reads is gone and every read is refused. `too-large`: a neighbourhood hit its cap and returned nothing. */
  kind: "broken" | "too-large"
  /** Bold, first: `route.since is gone`, `Too large:`. */
  title: string
  message: string
}

/**
 * What a World is, as JSON: every value already worded by the caller. The kit
 * counts and formats nothing the engine owns. A field left out is a row not drawn.
 *
 * Scope only: what a read is about. What may leave it — a field's level, the LLM
 * and its cap — is a policy's ({@link PolicyDefinitionData}), and never shown here.
 */
export interface WorldDefinitionData {
  name: string
  description?: string
  /** What it holds, as the engine counted it: `Holds 38 aircraft · 412 crew · counted 10:02`. */
  holds?: string
  warning?: WorldWarning
  /** The models it sees. */
  sees?: WorldFact
  /** The types of a seen model it leaves out. They set no level: that is a policy's word. */
  leavesOut?: WorldFact
  time?: WorldTime
  place?: WorldPlace
  /** What a record with no value for a filter does: `kept: a record with no date stays in`. */
  missing?: string
  /** Types no filter reads: `country, continent` · `no time field`. */
  unfiltered?: WorldFact
  /** Conditions per type. Up to 4 lines for each of 2 types show; the rest is counted. */
  where?: TypeConditions[]
  /** A neighbourhood's seed: `airport where code = DUB`. */
  around?: WorldFact
  /** How far it reaches: `2 hops · both ways · over route`. */
  reach?: WorldFact
  /** The neighbourhood's cap: `5,000 members`. */
  cap?: WorldFact
  action?: DefinitionAction
}

export interface WorldDefinitionProps
  extends WorldDefinitionData,
    Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  /** The foot link, and the `open in Model` of conditions cut short. */
  onAction?: (id: string) => void
}

function Fact({ fact }: { fact: WorldFact }) {
  return (
    <>
      {fact.value}
      <Note>{fact.note}</Note>
    </>
  )
}

const deg = (n: number) => (n < 0 ? `−${-n}` : String(n))

/** The map's size in px, and how much of the world it shows around a box at the least. */
const MAP_W = 200
const MAP_H = 110
const MIN_SPAN = 24

/**
 * The part of the world (in the land path's degrees) that frames `box`: three times its size,
 * at least 24° wide, at the map's aspect, moved back inside the world where it would leave it.
 * A box over the antimeridian is framed by the whole world.
 */
function boxView(box: WorldBox): { x: number; y: number; w: number; h: number } {
  const aspect = MAP_H / MAP_W
  if (box.west > box.east) return { x: 0, y: (180 - 360 * aspect) / 2, w: 360, h: 360 * aspect }
  const bw = box.east - box.west
  const bh = box.north - box.south
  const w = Math.min(360, Math.max(MIN_SPAN, bw * 3, (bh * 3) / aspect))
  const h = w * aspect
  const cx = box.west + 180 + bw / 2
  const cy = 90 - box.north + bh / 2
  const x = Math.min(Math.max(cx - w / 2, 0), 360 - w)
  const y = h >= 180 ? (180 - h) / 2 : Math.min(Math.max(cy - h / 2, 0), 180 - h)
  return { x, y, w, h }
}

/**
 * The box on the real world — Natural Earth's 1:110m land, equirectangular — zoomed to frame it,
 * with a graticule every 10° (30° once the view is wide). The map is a static path: no tiles, so
 * nothing is fetched and no one is told where the World looks.
 */
function BoxMap({ box }: { box: WorldBox }) {
  const view = boxView(box)
  const step = view.w > 120 ? 30 : 10
  const lines: string[] = []
  for (let lon = Math.ceil(view.x / step) * step; lon <= view.x + view.w; lon += step) lines.push(`M${lon} 0V180`)
  for (let lat = Math.ceil(view.y / step) * step; lat <= view.y + view.h; lat += step) lines.push(`M0 ${lat}H360`)
  const spans: [number, number][] =
    box.west <= box.east ? [[box.west, box.east]] : [[box.west, 180], [-180, box.east]]
  return (
    <svg
      width={MAP_W}
      height={MAP_H}
      viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
      role="img"
      aria-label={`Box west ${box.west}, south ${box.south}, east ${box.east}, north ${box.north}`}
      className="mt-1 block rounded-sm border border-border bg-background"
    >
      <path d={lines.join("")} className="stroke-border" strokeWidth="0.6" fill="none" vectorEffect="non-scaling-stroke" />
      <path d={WORLD_LAND} className="fill-muted-foreground/30" />
      {spans.map(([w, e]) => (
        <rect
          key={w}
          x={w + 180}
          y={90 - box.north}
          width={e - w}
          height={box.north - box.south}
          className="fill-primary/20 stroke-primary"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  )
}

/**
 * What a World is about — the filtered subgraph of a Graph every read in it
 * runs in — as a card: its name and what it holds, a warning if it cannot
 * answer, then one row for each thing the World uses (models, types left out,
 * time, place with a box on a small map, missing values, unfiltered types,
 * conditions, a neighbourhood) and a link to where it is edited.
 *
 * Scope, not access: a World limits what a read is about, never what a reader
 * or an LLM gets — that is a policy's, drawn by {@link PolicyDefinition} on the
 * same base. Read-only and engine-free: every value arrives worded
 * ({@link WorldDefinitionData}). {@link WorldChip} opens it in a popover.
 */
export const WorldDefinition = React.forwardRef<HTMLElement, WorldDefinitionProps>(
  (
    {
      name,
      description,
      holds,
      warning,
      sees,
      leavesOut,
      time,
      place,
      missing,
      unfiltered,
      where,
      around,
      reach,
      cap,
      action,
      onAction,
      ...props
    },
    ref,
  ) => {
    const open = action && onAction ? () => onAction(action.id) : undefined
    return (
      <DefinitionCard
        ref={ref}
        aria-label={`World ${name}`}
        icon={<Compass aria-hidden />}
        name={name}
        description={description}
        meta={holds}
        bands={warning ? [{ tone: "warning", title: warning.title, message: warning.message }] : undefined}
        action={action}
        onAction={onAction}
        data-warning={warning?.kind}
        {...props}
      >
        {sees ? <PropertyRow label="Sees"><Fact fact={sees} /></PropertyRow> : null}
        {leavesOut ? <PropertyRow label="Leaves out"><Fact fact={leavesOut} /></PropertyRow> : null}
        {time ? (
          <PropertyRow label="Time">
            {time.window}
            <Note>{time.note}</Note>
            <Under>{time.fields}</Under>
          </PropertyRow>
        ) : null}
        {place ? (
          <PropertyRow label="Place">
            {place.box ? (
              <>
                a box: west {deg(place.box.west)} · south {deg(place.box.south)} · east {deg(place.box.east)} · north{" "}
                {deg(place.box.north)}
              </>
            ) : null}
            {place.box && place.regions?.length ? <br /> : null}
            {place.regions?.length ? <>regions {place.regions.join(", ")}</> : null}
            <Note>{place.note}</Note>
            <Under>{place.fields}</Under>
            {place.box ? <BoxMap box={place.box} /> : null}
          </PropertyRow>
        ) : null}
        {missing ? <PropertyRow label="Missing">{missing}</PropertyRow> : null}
        {unfiltered ? <PropertyRow label="Not filtered"><Fact fact={unfiltered} /></PropertyRow> : null}
        {where?.length ? (
          <PropertyRow label="Where">
            <ConditionLines types={where} onOpen={open} openLabel="open in Model" />
          </PropertyRow>
        ) : null}
        {around ? <PropertyRow label="Around"><Fact fact={around} /></PropertyRow> : null}
        {reach ? <PropertyRow label="Reach"><Fact fact={reach} /></PropertyRow> : null}
        {cap ? <PropertyRow label="Cap"><Fact fact={cap} /></PropertyRow> : null}
      </DefinitionCard>
    )
  },
)
WorldDefinition.displayName = "WorldDefinition"
