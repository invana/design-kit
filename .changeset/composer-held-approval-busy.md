---
"@invana/assistant": patch
"@invana/blocks": patch
"@invana/ui": patch
---

The composer can be **held** (`composer.held`): while the turn waits on the person — a tool call to approve — the reason shows beside **Stop**, the prompt cannot be sent and the controls are fixed. The `approval` ask takes `busy`: while a decision is on its way it stays open and its buttons wait (`ApprovalCard` marks them `aria-busy`).
