---
"@invana/boards": patch
"@invana/ui": patch
---

`BoardPages` takes `active: null`: no tab is picked and its new `empty` prop fills the body, so a host can keep its open boards on the strip while none is on screen. `Workbook` gains the same `empty` slot, shown while `activeId` names no page.
