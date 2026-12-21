<!-- Fill every section; write "n/a — why" instead of deleting one. Standard: the invana-sdlc `pr-authoring` skill.
     Title: a conventional commit (`feat(forms): …`) — squash merges make it the commit on main and the release notes. -->

## Summary

<!-- One or two lines: what this PR does and why. Stacked? Say the merge order first ("Merge #N first"). -->

## Components and stories

| Package | Component / block | Change | Stories (added / changed) |
|---|---|---|---|
| `@invana/…` |  |  |  |

## Public API

<!-- Exports added / removed / renamed, props changed. A removal, rename or required-prop change is breaking:
mark the title `!` and add a BREAKING CHANGE footer with the migration. -->

## Consumers

<!-- Who uses what changed and what they'll notice: canvas (@invana/canvas-ui, canvas-designer), invana Studio,
other kit packages (e.g. blocks → ui). "None yet" for new, unused components. -->

## Visual changes

<!-- Screenshots before / after, light and dark, for anything a user sees. "n/a — no visual change". -->

## Verification

- [ ] `pnpm check-types`
- [ ] `pnpm lint`
- [ ] Unit tests for the packages touched
- [ ] Storybook `play` tests for the stories above
- [ ] Opened in Storybook (light + dark)

## Not in this PR

<!-- Follow-ups and known gaps. -->
