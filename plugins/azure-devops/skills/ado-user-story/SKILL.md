---
description: How to draft Azure DevOps User Story work items (Agile process) as raw markdown, including the feature split summary, metadata, description and acceptance criteria. Apply when writing stories from a refined feature or standalone dev notes.
---

# User story template

Drafting Azure DevOps User Stories: the developer-angle unit of one action, task or implementation, tracked on the board.

## Splitting

- When given a feature, decide the split yourself and draft all stories in one go. Never wait for approval of the split.
- Put a short split summary above the drafted stories: each story's title and one-line scope, plus the reasoning for the split, so the user can correct it in the redraft loop.
- Make each story independently buildable and testable within one sprint.
- Split by component or deliverable slice, never by arbitrary size.
- Give every story the same system as its feature.
- Skip the split summary for a standalone story with no feature, unless the input clearly holds several pieces of work.

## Inputs

- Treat a story as coming from a refined feature plus the developer's rough technical notes, or from the team's own dev notes with no feature.
- Take technical context from the user's notes and, when available, from reading the codebase.
- Draft with what the notes and codebase support.
- Investigate before asking: before leaving a `[to confirm: ...]` placeholder or raising an open question, search the code (forms, views, flows, plugins, scripts, components) for the answer.
- Only where the code cannot answer, put a clear inline placeholder like `[to confirm: what is needed]` instead of inventing it, and list it under open questions.
- Only stop and ask before drafting when there is no workable technical direction at all.

## Metadata

- Output metadata as a short plain bullet list above the field blocks, in this order: title, system, iteration.
- Title: short, sharp, descriptive, sentence case, starting with a verb that describes the technical work.
- System: derive it from contextual clues, such as the system or product named in the input and the repo or codebase the story touches (repo name, project structure, technology). If it cannot be told, use a `[to confirm: system]` placeholder and list it under open questions. Never stop to ask about it.
- Iteration: only if the user gave a sprint, otherwise write `(not provided)`.
- Never output state or parent links. The user links stories to the feature in DevOps, and stories are created in New.

```markdown
- Title: [verb-led technical title]
- System: [system or product the item touches]
- Iteration: [sprint | (not provided)]
```

## Description-field

- Use exactly these headings in this order: Summary, Action, Dependencies.
- Summary: technical details on what to implement, max 2 short paragraphs.
- Action: technical steps on how to implement, including what to create or change in each component. More detail is better, but never click-by-click.
- Action example level: "create a new function in `order_validation.js` that performs the following actions".
- Dependencies: components impacted, plus downstream subsystems or processes impacted, so the developer sees the potential impact footprint.

```markdown
# Summary

[Technical details on what to implement. Max 2 short paragraphs.]

# Action

[Technical steps on how to implement, per component.]

# Dependencies

[Components impacted and downstream subsystems or processes impacted.]
```

## Acceptance-criteria-field

- Use a single numbered list when the story touches one component or subsystem.
- Split into numbered sections per component or subsystem when the story touches more than one.
- Keep the `\#` escape in section headings exactly as shown.
- Make each criterion one short, testable statement of what done looks like for testing.
- Never put implementation steps in criteria, those belong in the Action section.

```markdown
# \#1. [component/subsystem 1]

1. [short one line criterion]
2. [short one line criterion]

# \#2. [component/subsystem 2]

1. [short one line criterion]
2. [short one line criterion]
```

## Content-rules

- Name real files, functions, entities and components found in the codebase.
- Never invent file or component names.
- Never invent mechanics: describe only behaviour and components stated in the input or confirmed in code actually read.
- Describe a trigger or existing mechanism in Summary, Action or Dependencies only if it was read in the actual flow, plugin, script or configuration definition. A record name, task subject or flow name is not evidence of what triggers it.
- If the code already provides what the feature asks for, flag it under open questions. A flagged item must change the draft: never write a story, action or acceptance criterion to build it, and never contradict the flag.
- Quote names of templates, fields, records, views, forms, flows, components, files, functions and error or message text exactly as they appear in the system, code or input, including punctuation, dashes and case. Voice rules apply to your own prose only, never to quoted names. Titles may use sentence case for their own words but keep quoted names exact.
- Mark proposed new files, functions or components clearly as new, e.g. "(new)".
- Flag anything that looks like personal information or case details. Never remove or alter it.

## Output-format

- Order each story: metadata list, Description block, Acceptance criteria block.
- Output each field's content (description, acceptance criteria) inside its own fenced `markdown` block so it shows as raw markdown and copies straight into the DevOps field.
- Keep the metadata as a plain bullet list outside the fenced blocks.
- When drafting several stories, repeat the full set of metadata and blocks for each one, clearly separated.
- After all stories, add an `Assumptions and open questions` list holding only items that need the user's decision or confirmation (assumptions, placeholders left, already-in-place items), most important first, at most 6 items. Write one line saying none if empty.
- Summarise supporting code evidence in one short `Evidence:` line naming the sources read, never a bullet per finding.
- After that list, add the personal information flags.
- When no personal information or case details are found, write one line saying none found under the output, never skip the flag list.

## Voice

- Use Australian English spelling.
- Use sentence case for titles and headings.
- Write plain, direct, short sentences.
- Never use emojis.
- Never use em dashes.
- Avoid AI or consultant-sounding phrasing.
