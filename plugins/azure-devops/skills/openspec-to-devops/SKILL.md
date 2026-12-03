---
description: Turn an OpenSpec change into an Azure DevOps feature plus user stories, as raw markdown ready to paste. Use when asked to export, write up or create DevOps items for an OpenSpec change, or after a proposal is approved in a repo that tracks work in Azure DevOps.
---

# OpenSpec to DevOps

Draft one Azure DevOps feature and its user stories from one OpenSpec change. Output only, never create or edit work items in DevOps yourself.

## Steps

1. Find the change under `openspec/changes/<name>/`. If no name was given, run `openspec list` and ask which one when there is more than one active change.
2. Read `proposal.md`, every file under `specs/`, `tasks.md`, and `design.md` if it exists.
3. Load the `ado-feature` and `ado-user-story` skills and follow their rules exactly. This skill only says where each part comes from. Where the two disagree, their rules win.
4. Draft the feature, then the stories, then one shared set of lists at the end (see output).

## Feature mapping

- Role line: the user role named in the proposal or specs. Otherwise follow `ado-feature` placeholder rules.
- Current behaviour: from the proposal's why section, describing how things work today only.
- Desired behaviour: the outcomes from what changes and the spec requirements, rewritten as the state wanted. Strip every mechanism, component, file or design choice. Those belong in the stories.
- Impact: from the proposal's impact section and why section, limited to who it affects and how much. Drop the list of affected code and specs, that is developer detail.

## Story mapping

- Split: use the numbered sections in `tasks.md` as the starting split, adjusted by component or deliverable slice per `ado-user-story`. Put the split summary above the stories.
- Summary: what the slice implements, from `design.md` decisions and the matching tasks.
- Action: the matching tasks from `tasks.md`, expanded per component with real file and function names from the change or the code. Mark new ones `(new)`.
- Dependencies: affected code and specs from the proposal impact, plus risks or downstream effects from `design.md`.
- Acceptance criteria: convert each WHEN/THEN scenario in the specs that this slice covers into one short testable statement. Group by component when the slice touches more than one. Every scenario in the change must land in exactly one story. List any that don't fit under open questions.

## Accuracy

- The change is the source. Never add scope, requirements or criteria it does not contain.
- If a task is already marked done in `tasks.md`, say so under open questions instead of dropping it silently.
- If `openspec validate <name> --strict` fails, report that in one line at the top and still draft.

## Output

- Feature first (metadata, fenced description), then the split summary, then each story (metadata, fenced description, fenced acceptance criteria).
- After everything, one `Assumptions and open questions` list for the whole set (at most 6), one `Evidence:` line naming the change files and code read, then the personal information flags.
- Voice per the `ado-*` skills: Australian English, sentence case, no emojis, no em dashes.
