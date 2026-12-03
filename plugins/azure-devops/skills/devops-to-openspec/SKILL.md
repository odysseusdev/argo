---
description: Turn Azure DevOps work items that already exist (a feature plus its user stories) into an OpenSpec change, keeping the board's wording and IDs. Use when work starts from items already on the board, or when the user pastes a feature and stories and asks to plan or spec them.
---

# DevOps to OpenSpec

Draft one OpenSpec change from one Azure DevOps feature and its user stories. The work items are the source of truth: the change restates them in OpenSpec's shape, it does not redesign them.

## Input

- The user pastes the feature and its stories (any format: the raw fields, the drafts from the `ado-feature` / `ado-user-story` skills, or a copy from the board).
- If an Azure DevOps MCP server is connected and the user gives work item IDs, read the items from it instead. Never create or edit work items.
- A bug or a single story with no feature does not need a change. Say so and offer a quick plan in chat that quotes the item instead.
- Stop and ask only if there is no feature, or the stories can't be told apart.

## Steps

1. Read the items, then read the code the stories name (Serena symbol tools first, then grep) so names and mechanisms in the change are real.
2. Pick a change name: short, kebab-case, verb-led, from the feature title (e.g. `add-theme-toggle`). Check `openspec list` for a clash.
3. Scaffold the change the way `/openspec-propose` does (use that skill if it is loaded), keeping OpenSpec's own required headings, then fill it with the mapping below.
4. Run `openspec validate <name> --strict` and fix until it passes.
5. Report in a short list: the change name, what each item mapped to, and the open questions.

## Mapping

| Work item part | Goes to |
| --- | --- |
| Feature ID and title | First line of `proposal.md`, e.g. `Feature 12345: Add theme toggle` |
| Feature role line, current behaviour | `proposal.md` why section |
| Feature desired behaviour | `proposal.md` what changes section, as outcomes |
| Feature impact | `proposal.md` impact section, plus affected specs and code found in step 1 |
| Each story | One numbered task group in `tasks.md`, headed with its ID and title, e.g. `## 1. Story 12346: Create theme context` |
| Story action steps | Tasks inside that group, one checkbox per step |
| Story summary, action detail, dependencies | `design.md`, one section per story |
| Story acceptance criteria | Spec requirements and WHEN/THEN scenarios under `specs/<capability>/spec.md` |

## Rules

- Keep the items' wording, names and IDs. Tidy only to fit OpenSpec's format.
- Every acceptance criterion becomes at least one scenario. If a criterion is too vague to write as WHEN/THEN, keep it as close as possible and list it under open questions. Never drop one.
- Never add scope, requirements, tasks or criteria the items don't contain. If the code shows something is missing from the stories (a migration, a dependency), list it under open questions, not as a task.
- If the code shows something a story asks for already exists, flag it. Don't write a task to build it.
- The feature stays problem-level in `proposal.md`. Solution detail from the stories goes in `design.md` and `tasks.md` only.
- Use `[to confirm: ...]` placeholders where the items and code can't answer something.

## Output

- The change files, written to `openspec/changes/<name>/`.
- Then in chat: the mapping summary, `Assumptions and open questions` (at most 6, most important first), and one `Evidence:` line naming the items and code read.
- Voice per the professional profile: Australian English, sentence case, no emojis, no em dashes.
