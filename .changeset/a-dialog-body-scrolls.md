---
"@invana/ui": minor
---

A dialog fits the viewport, and `DialogBody` is the part that scrolls. `DialogContent` is capped at the viewport's height less a margin and lays its parts out as a column; put long content in a `DialogBody` between `DialogHeader` and `DialogFooter` and only the body scrolls, the header and footer staying on screen. A `<form>` or `FieldGroup` may wrap the three. The body reaches a step past its edges, so a focused field's ring at the top, bottom or sides is drawn, not clipped by the scroll.

A dialog with no `DialogBody` scrolls as a whole, so a tall one never pushes its footer off screen.
