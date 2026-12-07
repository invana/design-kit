---
"@invana/ui": patch
---

A badge stays on one line. It has a fixed height, so in a cell narrower than its text it wrapped and the second line was cut off; it now keeps its width (`whitespace-nowrap`, `shrink-0`) and the rest of the cell gives way.
