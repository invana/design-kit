---
"@invana/themes": patch
---

`AppLayoutV2` closes a folded rail's peek while rendering, not in an effect, when the rail opens or loses its section — no frame draws a peek that no longer applies, and the themes package lints clean.
