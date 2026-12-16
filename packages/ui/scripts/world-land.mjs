#!/usr/bin/env node
/**
 * Writes `src/components/ui-extended/world-land.ts`: the world's land as one SVG path, for
 * `WorldDefinition`'s box map.
 *
 * Source: Natural Earth 1:110m land (public domain), as `land-110m.json` of the `world-atlas`
 * package (ISC, © Michael Bostock). Download it once, then run from `packages/ui`:
 *
 *   curl -sSfLo land-110m.json https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/land-110m.json
 *   node scripts/world-land.mjs land-110m.json
 *
 * The projection is equirectangular in degrees: x = longitude + 180 (0–360), y = 90 − latitude
 * (0–180), to a tenth of a degree, simplified to that tolerance and written as relative line-tos.
 * The TopoJSON is decoded here (delta-coded arcs, then rings of arcs), so the kit takes no
 * dependency for it. Rings crossing the antimeridian are unwrapped and drawn on both sides.
 */
import { readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const [, , input] = process.argv
if (!input) {
  console.error("usage: node scripts/world-land.mjs <land-110m.json>")
  process.exit(1)
}

const topology = JSON.parse(readFileSync(input, "utf8"))
const { scale, translate } = topology.transform

/** Each arc as absolute [lon, lat] points: the stored positions are deltas from the one before. */
const arcs = topology.arcs.map((arc) => {
  let x = 0
  let y = 0
  return arc.map(([dx, dy]) => {
    x += dx
    y += dy
    return [x * scale[0] + translate[0], y * scale[1] + translate[1]]
  })
})

/** A ring from its arc indexes; a negative index `~i` is arc `i` reversed. Shared ends are kept once. */
function ring(indexes) {
  const points = []
  for (const i of indexes) {
    const arc = i < 0 ? [...arcs[~i]].reverse() : arcs[i]
    points.push(...(points.length ? arc.slice(1) : arc))
  }
  return points
}

/** Tenths of a degree: the path's unit before it is written. */
const tenth = (n) => Math.round(n * 10)

/** Douglas–Peucker: drops points within `tolerance` (in tenths) of the line their neighbours make. */
function simplify(points, tolerance) {
  if (points.length < 3) return points
  const [ax, ay] = points[0]
  const [bx, by] = points[points.length - 1]
  const len = Math.hypot(bx - ax, by - ay) || 1
  let far = 0
  let at = 0
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i]
    const dist = Math.abs((bx - ax) * (ay - py) - (ax - px) * (by - ay)) / len
    if (dist > far) [far, at] = [dist, i]
  }
  if (far <= tolerance) return [points[0], points[points.length - 1]]
  return [...simplify(points.slice(0, at + 1), tolerance).slice(0, -1), ...simplify(points.slice(at), tolerance)]
}

/** A decimal of tenths, short: 12 → "1.2", -3 → "-.3". */
const num = (t) => {
  const s = (t / 10).toString()
  return s.replace(/^(-?)0\./, "$1.")
}

/** Relative line-tos, each pair joined so a sign or a dot separates where it can. */
const pairs = (deltas) =>
  deltas
    .flatMap(([dx, dy]) => [num(dx), num(dy)])
    .reduce((out, n) => out + (out && !n.startsWith("-") && !(n.startsWith(".") && /\.\d*$/.test(out)) ? " " : "") + n, "")
const polygons = topology.objects.land.geometries.flatMap((g) =>
  g.type === "Polygon" ? [g.arcs] : g.type === "MultiPolygon" ? g.arcs : [],
)
/**
 * A ring that crosses the antimeridian jumps 360° between two points, which an equirectangular
 * path draws as a band across the world. Unwrapped, it runs on past ±180°; it is then drawn once
 * as it is and once shifted by 360°, so each side of the map shows its part. A ring that goes all
 * the way round (Antarctica) cannot be unwrapped, and is kept as it is.
 */
function unwrapped(points) {
  let shift = 0
  const out = []
  for (const [lon, lat] of points) {
    const prev = out[out.length - 1]
    if (prev) {
      const step = lon + shift - prev[0]
      if (step > 180) shift -= 360
      else if (step < -180) shift += 360
    }
    out.push([lon + shift, lat])
  }
  if (Math.abs(out[out.length - 1][0] - out[0][0]) > 180) return [points]
  const lons = out.map((p) => p[0])
  const copies = [out]
  if (Math.max(...lons) > 180) copies.push(out.map(([lon, lat]) => [lon - 360, lat]))
  if (Math.min(...lons) < -180) copies.push(out.map(([lon, lat]) => [lon + 360, lat]))
  return copies
}

const d = polygons
  .flatMap((polygon) => polygon.map(ring))
  .flatMap(unwrapped)
  .map((points) => {
    const xy = points.map(([lon, lat]) => [tenth(lon + 180), tenth(90 - lat)])
    // Drop repeats the rounding made, then points no thumbnail can show (a tenth of a degree).
    const ring = xy.filter((p, i) => i === 0 || p[0] !== xy[i - 1][0] || p[1] !== xy[i - 1][1])
    // A closed ring starts where it ends, which is no line to measure from: simplify its two halves.
    const mid = Math.floor(ring.length / 2)
    const kept = [...simplify(ring.slice(0, mid + 1), 1).slice(0, -1), ...simplify(ring.slice(mid), 1)]
    if (kept.length < 3) return ""
    const deltas = kept.slice(1).map((p, i) => [p[0] - kept[i][0], p[1] - kept[i][1]])
    return `M${num(kept[0][0])} ${num(kept[0][1])}l${pairs(deltas)}z`
  })
  .join("")

const out = join(dirname(fileURLToPath(import.meta.url)), "../src/components/ui-extended/world-land.ts")
writeFileSync(
  out,
  `/**
 * The world's land as one SVG path, equirectangular in degrees: x = longitude + 180 (0–360),
 * y = 90 − latitude (0–180). Natural Earth 1:110m land (public domain), from the \`world-atlas\`
 * package (ISC, © Michael Bostock). Generated by \`scripts/world-land.mjs\`; do not edit.
 */
export const WORLD_LAND = ${JSON.stringify(d)}
`,
)
console.log(`${out}: ${(d.length / 1024).toFixed(1)} KB, ${polygons.length} polygons`)
