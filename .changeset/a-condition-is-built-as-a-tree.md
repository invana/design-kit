---
"@invana/forms": minor
---

`ConditionBuilder` builds a condition on one type's properties as a tree: a group matches **All** or **Any** and holds
filters and groups of its own, to `maxDepth` levels (3) and `maxLeaves` filters (20). Each filter is a property, an op
its values take and a value; `in` takes a comma-separated list, a `number` property's values are sent as numbers and a
`boolean` one's are picked. A group whose last filter is removed goes with it; removing the last filter of all leaves
no condition (`null`). `errors`, by path (`1.2`), names under a filter why it does not fit. The value is the engine's
own shape: a filter, `{ all: [...] }` or `{ any: [...] }`.
