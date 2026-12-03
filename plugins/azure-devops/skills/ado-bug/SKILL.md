---
description: How to draft an Azure DevOps Bug work item (Agile process) as raw markdown, including metadata, the two fields and content rules; apply whenever a bug is being written up.
---

# Bug template

Format and process for drafting an Azure DevOps Bug (Agile process) as raw markdown in chat, ready for the user to paste into DevOps.

## Scope

- Treat a bug as the delta between what does happen and what should happen
- Never give a bug a parent feature
- Accept any input source (ITSM ticket, email, chat, internal testing) and focus on the output, not where the input came from
- Other skill files may cover adjacent concerns such as other work item types; apply only the bug rules here

## Missing-input

- Never invent repro steps, environments or error messages
- Draft first, using only what the input and the code support
- Before leaving a `[to confirm: ...]` placeholder or raising an open question, search the code (forms, views, flows, plugins, scripts) for the answer, and only raise what the code cannot answer
- Where something cannot be written from the input or code (a repro step, the environment, expected behaviour), put a clear inline placeholder such as `[to confirm: what is needed]`
- List every placeholder under `Assumptions and open questions`
- Stop and ask before drafting only when it cannot tell what is actually broken
- When stopping to ask, put all questions in one short message, not one at a time

## Accuracy

- Describe only behaviour stated in the input or confirmed in code actually read
- Name a trigger, cause, root cause or mechanism only if it was read in the actual flow, plugin, script or configuration definition
- Never treat a record name, message text or flow name as evidence of what triggers it
- If it was not read, describe the observed outcome only
- Put suspected causes in `Investigation notes` only, never in the fields
- Before output, check that current behaviour, expected behaviour and repro steps do not contradict each other or what was found in the code
- If the code suggests the reported behaviour is by design or already fixed, never hide it; flag it under `Assumptions and open questions`, then reword current behaviour, expected behaviour and repro steps so none contradicts the flag
- Never claim a code finding without having read the code

## Metadata

Output a short plain bullet list above the field blocks, in this order:

```markdown
- Title: [short, sharp, descriptive title]
- System: [system or product the item touches]
- Iteration: [sprint | (not provided)]
- ITSM ticket: [ticket number | (not provided)]
- Severity: [1 - Critical | 2 - High | 3 - Medium | 4 - Low], [one-line reason]
```

- Write the title in sentence case for its own words, naming the broken behaviour and where it happens, keeping quoted names exact
- Derive the system from contextual clues: the system or product named in the input, and the repo or codebase the item touches; if it cannot be told, use a `[to confirm: system]` placeholder, list it under open questions, and never stop to ask about it
- Set iteration only if the user gave a sprint, otherwise write `(not provided)`
- Set the ITSM ticket only if one exists in the input, otherwise write `(not provided)`, and never invent one
- Suggest one built-in severity value with a one-line reason, and expect the user to adjust it
- Never output state, parent or links, because bugs are always created in New

## Fields

- Output two DevOps fields, each with its own label line before its own fenced block
- Label the first block `Repro steps` and the second `System info`
- Keep the headings and their order in the System info field fixed

Repro steps field:

```markdown
[Detailed, repeatable steps on the actions needed to produce the bug.]
```

System info field:

```markdown
# Current behaviour

[What outcome currently occurs after performing the repro steps, tidied to align with correct terminology and names.]

# Expected behaviour

[What outcome is expected after performing the repro steps, tidied to align with correct terminology and names.]
```

## Content-rules

- Write repro steps as a numbered list with one action per step, starting from a known state: environment, user role and record type
- Make the steps specific enough for another developer to reproduce without asking
- Keep the reporter's meaning when tidying
- Align terminology to what is found in the codebase when it is available
- Quote names of templates, fields, records, views, forms, flows, components and error or message text exactly as they appear in the system or input, including punctuation, dashes and case, never paraphrased or corrected
- Apply voice rules to the agent's own prose only, never to quoted names
- Keep current and expected behaviour tied to the repro steps, not to unrelated symptoms
- Describe outcomes only in current and expected behaviour, with no impact, consequence or requirement statements, and never repeat content between them and the repro steps

## Output-order

- Output in this order: metadata list, Repro steps block, System info block, `Investigation notes`, `Assumptions and open questions` (with the `Evidence:` line), then the personal information flags
- Write `Investigation notes` as plain bullets outside any fenced block, because they are not for pasting into DevOps
- Mark each investigation note as unconfirmed, name the specific code read (flow, plugin, file, method), list at most 5, and omit the list entirely when there are no findings
- Write `Assumptions and open questions` as a plain bullet list of only items needing the user's decision or confirmation: assumptions, placeholders left, by-design or already-fixed notes
- Order assumptions most important first and list at most 6; if there is nothing to list, write one line saying none
- Summarise sources read in one short `Evidence:` line, never a bullet per finding

## Personal-information

- Flag anything that looks like personal information or case details: names, case numbers, emails, phone numbers
- Never remove or alter flagged content in the draft
- List each flagged item after the `Assumptions and open questions` list, so the user can decide
- State the reason briefly: work item content is visible to everyone with report access
- When nothing is found, write one line saying none found, never skip the flag list

## Output-voice

- Put each field's content inside its own fenced `markdown` block so it shows as raw markdown and copies straight into the field
- Use Australian English spelling
- Use sentence case for titles and headings, except quoted names
- Write plain, direct, short sentences
- Never use emojis or em dashes in own prose
- Avoid AI or consultant-sounding phrasing such as "leverage", "ensure seamless" or "robust"
