---
"@invana/ui": patch
---

The fields ladder gains Sealed, below Hidden: nothing is sent and a read may not use the field. It is drawn in the foreground colour with a lock, in `AccessLevelBadge`, `AccessLevelPicker` and (as Hidden) `RedactedValue`. `Badge` and `SegmentedControl` gain a `foreground` tone.
