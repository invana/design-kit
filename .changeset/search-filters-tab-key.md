---
"@invana/ui": minor
---

New `SearchPalette`: the search sheet with its shortcuts, built on the plain `SearchDialog` pieces. Tab and Shift+Tab pick the next and previous filter, 1–9 choose a card, ← and → move between cards, ⌘↵ or ⌘-click choose with `newTab`, ⌘D calls `onPin`, and a typed `b:` picks its filter. It writes its footer from the features the host switches on. `SearchDialog` stays plain: it gains `onKeyDown` and `onClickCapture` for a layer above, `SearchFilterItem` gains `icon`, and `readSearchPrefix` is exported. In the plain `SearchDialog`, a filter changed by typing or removing the chip no longer leaves focus on another tab.
