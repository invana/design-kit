import * as React from "react"
import { createPortal } from "react-dom"

interface PanelHeaderValue {
  /** The panel has a label bar, so there is a slot to fill. */
  hasHeader: boolean
  /** The element at the right of the label bar, once it is mounted. */
  slot: HTMLElement | null
}

/** Set by the board around each panel; outside a board there is no header and no slot. */
export const PanelHeaderContext = React.createContext<PanelHeaderValue>({
  hasHeader: false,
  slot: null,
})

/**
 * Whether the panel being drawn has a label bar to put actions in.
 *
 * A renderer that needs a fallback (a panel with no `title` has no bar) reads
 * this on its first render, before the slot is mounted, so the fallback never
 * flashes in and out.
 */
export function usePanelHeader(): { hasHeader: boolean } {
  const { hasHeader } = React.useContext(PanelHeaderContext)
  return { hasHeader }
}

/**
 * Icon actions a panel's renderer puts in its own header, beside the spec's
 * `actions` and `aside` — `Controls` and `Maximise` on a canvas panel.
 *
 * The children stay in the renderer's tree (portalled, not copied), so their
 * state and context are the renderer's own and nothing is lifted into the spec.
 * Keep it to a few icon buttons: the header carries facts and one or two
 * affordances, never a toolbar. Draws nothing where the panel has no label bar;
 * check {@link usePanelHeader} and draw the actions in the body instead.
 */
export function PanelHeaderActions({ children }: { children: React.ReactNode }) {
  const { slot } = React.useContext(PanelHeaderContext)
  return slot ? createPortal(children, slot) : null
}
