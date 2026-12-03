---
description: turn an OpenSpec change into an Azure DevOps feature plus user stories, as raw markdown ready to paste. use when asked to export, write up or create DevOps items for an OpenSpec change, or after a proposal is approved in a repo that tracks work in Azure DevOps.
---

# openspec to devops

draft one Azure DevOps feature and its user stories from one OpenSpec change. output only, never create or edit work items in DevOps yourself.

## steps

1. find the change under `openspec/changes/<name>/`. if no name was given, run `openspec list` and ask which one when there is more than one active change.
2. read `proposal.md`, every file under `specs/`, `tasks.md`, and `design.md` if it exists.
3. load the `ado-feature` and `ado-user-story` skills and follow their rules exactly. this skill only says where each part comes from. where the two disagree, their rules win.
4. draft the feature, then the stories, then one shared set of lists at the end (see output).

## feature mapping

- role line: the user role named in the proposal or specs. otherwise follow `ado-feature` placeholder rules.
- current behaviour: from the proposal's why section, describing how things work today only.
- desired behaviour: the outcomes from what changes and the spec requirements, rewritten as the state wanted. strip every mechanism, component, file or design choice. those belong in the stories.
- impact: from the proposal's impact section and why section, limited to who it affects and how much. drop the list of affected code and specs, that is developer detail.

## story mapping

- split: use the numbered sections in `tasks.md` as the starting split, adjusted by component or deliverable slice per `ado-user-story`. put the split summary above the stories.
- summary: what the slice implements, from `design.md` decisions and the matching tasks.
- action: the matching tasks from `tasks.md`, expanded per component with real file and function names from the change or the code. mark new ones `(new)`.
- dependencies: affected code and specs from the proposal impact, plus risks or downstream effects from `design.md`.
- acceptance criteria: convert each WHEN/THEN scenario in the specs that this slice covers into one short testable statement. group by component when the slice touches more than one. every scenario in the change must land in exactly one story. list any that don't fit under open questions.

## accuracy

- the change is the source. never add scope, requirements or criteria it does not contain.
- if a task is already marked done in `tasks.md`, say so under open questions instead of dropping it silently.
- if `openspec validate <name> --strict` fails, report that in one line at the top and still draft.

## output

- feature first (metadata, fenced description), then the split summary, then each story (metadata, fenced description, fenced acceptance criteria).
- after everything, one `Assumptions and open questions` list for the whole set (at most 6), one `Evidence:` line naming the change files and code read, then the personal information flags.
- voice per the `ado-*` skills: Australian English, sentence case, no emojis, no em dashes.
