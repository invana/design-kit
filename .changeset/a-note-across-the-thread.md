---
"@invana/assistant": patch
---

A conversation takes a **note** turn (`role: "note"`): a line across the thread that is nobody's turn, with an optional link after its words that dispatches `{ type: "action", turn, action }`. A forked conversation marks where it carries on from another — `Forked after turn 1 from Busiest airports in Europe` — and a host can say that earlier turns were cleared.
