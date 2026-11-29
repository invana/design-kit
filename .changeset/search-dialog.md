---
"@invana/ui": patch
---

`SearchDialog` is search that opens on the reader's recent work: `SearchDialogInput` (a large input with a filter chip; ⌫ in it empty removes the chip), `SearchFilters` (one per kind, with a count or its prefix), `SearchList` with `SearchCards` (Jump back in, four across) above `SearchGroup` · `SearchItem` (the typed text bold, a Top hit) and a `SearchPreview` beside them, the list's full height, and `SearchFooter` for the keys. The host fetches, ranks and counts; the list never filters on its own.
