---
"@invana/boards": patch
"@invana/ui": patch
"@invana/forms": patch
---

A board panel can be maximised: `expandable` (or its renderer's `expandable` default) puts a `Maximise` button at the right of the header, which grows the whole panel — header, body and footer — to the whole screen, or the window where the browser refuses full screen; `Restore` or Esc puts it back. Only its size changes, so the renderer keeps everything a person did in it. `usePanelExpand()` lets a renderer read and set it. Menus, popovers, dialogs, sheets and selects mount in the element shown full screen (`usePortalContainer()`), so they show there too.
