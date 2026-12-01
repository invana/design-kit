import * as React from "react"

function subscribe(onChange: () => void) {
  document.addEventListener("fullscreenchange", onChange)
  return () => document.removeEventListener("fullscreenchange", onChange)
}

const current = () => (document.fullscreenElement as HTMLElement | null) ?? null
const onServer = () => null

/**
 * Where a menu, popover or dialog mounts: the element the browser shows full
 * screen, if one is, else `null` — the document body, Radix's default.
 *
 * In full screen the browser draws only that element and what is inside it,
 * so content portalled to the body would open invisibly. Every kit component
 * that portals passes this as its `container`.
 */
export function usePortalContainer(): HTMLElement | null {
  return React.useSyncExternalStore(subscribe, current, onServer)
}
