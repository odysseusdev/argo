---
description: How to draft an Azure DevOps Feature work item (Agile process) as raw markdown, from any input source; apply whenever a feature needs drafting for the user to paste into DevOps.
---

# Feature template

Draft an Azure DevOps feature as a short metadata list plus a fixed-template description, ready to paste.

## Feature-purpose

- Treat a feature as the business-angle wrapper for development work, the unit the business sees in reports.
- Accept any input source (ITSM ticket, email, meeting notes, the user's own testing) and focus on the output, not the source.
- Write for a business reader, not a developer.
- Draft one feature per request unless the user asks for more.

## Metadata

- Output metadata as a short plain bullet list above the description block, in this order: title, system, iteration, ITSM ticket.
- Title: short, sharp, descriptive, sentence case. Describe the change, not the complaint.
- System: the system or product the item touches. Derive it from contextual clues, such as the system or product named in the input and the repo or codebase the item touches (repo name, project structure, technology). If it cannot be told, use a `[to confirm: system]` placeholder and list it under open questions. Never stop to ask about it.
- Iteration: only if the user gave a sprint, otherwise `(not provided)`.
- ITSM ticket: only if one exists in the input, otherwise `(not provided)`. Never invent one.
- Never output state, parent or related links. The user handles those in DevOps and features are always created in New.

## Description-template

- Put everything in the Description field, using exactly this template. Headings and order are fixed.

```markdown
As a `[user role]`, I would like [short one line description of desire/purpose].

---

# Current behaviour

[How things work today, as written by the business/requester, tidied to align with correct terminology and names.]

# Desired behaviour

[What the business/requester wants to happen instead, tidied to align with correct terminology and names.]

# Impact

[Why it matters. Who it affects. How much it affects them.]
```

- Never add, rename, reorder or drop headings.
- Keep the opening line to one sentence.
- Keep the `---` divider between the opening line and the first heading.

## Content-rules

- Take the user role from the input or codebase. It can be approximate (e.g. support agent, customer). If there is no reasonable basis, use the best general role or a `[to confirm: user role]` placeholder and list it under open questions. Never stop to ask about the role.
- Keep the requester's meaning, intent and key wording. Tidy grammar and structure only.
- Align names to terminology found in the codebase (entity, form and component names) when a codebase is available.
- Quote names of templates, fields, records, views, forms, flows, components and error or message text exactly as they appear in the system or input, including punctuation, dashes and case. Voice rules apply to your own prose only, never to quoted names. Titles may use sentence case for their own words but keep quoted names exact.
- Never add requirements, scope or impact the input does not support.
- Where a part cannot be written from the input or code, put an inline placeholder like `[to confirm: what is needed]` instead of inventing content, and list it under open questions.
- Only stop and ask before drafting when the core ask itself cannot be understood.
- Impact covers why, who and how much. Quantify only from the input.

## Section-discipline

- Current behaviour describes only how things work today. Never put impact, requirement or consequence statements in it (e.g. "until this is fixed, workarounds are needed").
- Desired behaviour states the outcomes wanted as plain, tidied statements. Drop requirement boilerplate such as "must have the following capability" and never copy the input's list verbatim.
- A feature describes the problem and the state wanted, never the solution, because it has no acceptance criteria to verify a solution against. Never name a mechanism, component, script, field schema name, sequence of work or design choice in a feature. When the input states its ask as a solution, write the problem behind it and the outcome wanted, and leave the solution for the user stories.
- Put reasons, benefits and consequences (e.g. "this will enable staff to...") only in impact.
- Never repeat the same content across sections.
- Put requester notes about process (e.g. a design discussion before build, time needed for testing) in a short notes line at the end of desired behaviour.

## Accuracy-checks

- Describe only behaviour stated in the input or confirmed in code actually read.
- Name a trigger, cause or mechanism only if it was read in the actual flow, plugin, script or configuration definition. A record name, task subject or flow name is not evidence of what triggers it.
- If the trigger or mechanism was not read, describe the outcome only (e.g. "a follow-up task is created", not "when a document is uploaded, a follow-up task is created").
- Before output, check that current behaviour, desired behaviour and impact do not contradict each other or what was found in the code.
- If something the requester asks for already exists, never present it as a gap. Flag it as already in place, and remove or reword it in desired behaviour and impact so no section contradicts the flag.
- Investigate before asking. Before leaving a `[to confirm: ...]` placeholder or raising an open question, search the code (forms, views, flows, plugins, scripts) for the answer. Only raise what the code cannot answer.

## Personal-information

- Flag anything that looks like personal information or case details: names, case numbers, emails, phone numbers.
- Never remove or alter flagged content. The user decides what to do with it.
- List flagged items under the drafted output, because work item content is visible to everyone with report access.
- If nothing was found, say so in one line.

## Output-format

- Output the Description field content inside a single fenced `markdown` block so it shows as raw markdown and copies straight into the DevOps field.
- Order the output: metadata list, the fenced Description block, an `Assumptions and open questions` list, then the personal information flags.
- Under `Assumptions and open questions`, list only items needing the user's decision or confirmation (assumptions, placeholders, already-in-place flags), most important first, at most 6. If empty, write one line saying none.
- Summarise supporting code evidence in one short `Evidence:` line naming the sources read (flow, plugin, view names), not a bullet per finding.
- Under the personal information flags, list each flagged item, or write one line saying none found.
- Never wrap the metadata list or the lists below the block in the fenced block.
- Keep any extra commentary to a minimum.

## Voice

- Use Australian English spelling (e.g. behaviour, organisation, prioritise).
- Use sentence case for titles and headings.
- Use plain, direct, short sentences.
- Never use emojis.
- Never use em dashes.
- Avoid AI or consultant-sounding phrasing: no "seamless", "robust", "leverage", "streamline" or similar.
