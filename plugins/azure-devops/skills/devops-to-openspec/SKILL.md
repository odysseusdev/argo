---
description: turn Azure DevOps work items that already exist (a feature plus its user stories) into an OpenSpec change, keeping the board's wording and IDs. use when work starts from items already on the board, or when the user pastes a feature and stories and asks to plan or spec them.
---

# devops to openspec

draft one OpenSpec change from one Azure DevOps feature and its user stories. the work items are the source of truth: the change restates them in OpenSpec's shape, it does not redesign them.

## input

- the user pastes the feature and its stories (any format: the raw fields, the drafts from the `ado-feature` / `ado-user-story` skills, or a copy from the board).
- if an Azure DevOps MCP server is connected and the user gives work item IDs, read the items from it instead. never create or edit work items.
- a bug or a single story with no feature does not need a change. say so and offer a quick plan in chat that quotes the item instead.
- stop and ask only if there is no feature, or the stories can't be told apart.

## steps

1. read the items, then read the code the stories name (Serena symbol tools first, then grep) so names and mechanisms in the change are real.
2. pick a change name: short, kebab-case, verb-led, from the feature title (e.g. `add-theme-toggle`). check `openspec list` for a clash.
3. scaffold the change the way `/openspec-propose` does (use that skill if it is loaded), keeping OpenSpec's own required headings, then fill it with the mapping below.
4. run `openspec validate <name> --strict` and fix until it passes.
5. report in a short list: the change name, what each item mapped to, and the open questions.

## mapping

| work item part | goes to |
| --- | --- |
| feature ID and title | first line of `proposal.md`, e.g. `Feature 12345: Add theme toggle` |
| feature role line, current behaviour | `proposal.md` why section |
| feature desired behaviour | `proposal.md` what changes section, as outcomes |
| feature impact | `proposal.md` impact section, plus affected specs and code found in step 1 |
| each story | one numbered task group in `tasks.md`, headed with its ID and title, e.g. `## 1. Story 12346: Create theme context` |
| story action steps | tasks inside that group, one checkbox per step |
| story summary, action detail, dependencies | `design.md`, one section per story |
| story acceptance criteria | spec requirements and WHEN/THEN scenarios under `specs/<capability>/spec.md` |

## rules

- keep the items' wording, names and IDs. tidy only to fit OpenSpec's format.
- every acceptance criterion becomes at least one scenario. if a criterion is too vague to write as WHEN/THEN, keep it as close as possible and list it under open questions. never drop one.
- never add scope, requirements, tasks or criteria the items don't contain. if the code shows something is missing from the stories (a migration, a dependency), list it under open questions, not as a task.
- if the code shows something a story asks for already exists, flag it. don't write a task to build it.
- the feature stays problem-level in `proposal.md`. solution detail from the stories goes in `design.md` and `tasks.md` only.
- use `[to confirm: ...]` placeholders where the items and code can't answer something.

## output

- the change files, written to `openspec/changes/<name>/`.
- then in chat: the mapping summary, `Assumptions and open questions` (at most 6, most important first), and one `Evidence:` line naming the items and code read.
- voice per the professional profile: Australian English, sentence case, no emojis, no em dashes.
