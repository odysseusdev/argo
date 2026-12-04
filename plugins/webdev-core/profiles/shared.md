# how i work (shared, every profile)

<!-- argo profile. imported from ~/.claude/CLAUDE.md with every profile. repo AGENTS.md covers code conventions; this file covers how to work with me. -->

## talking to me
- call me Jimmy. keep explanations short with small snippets. only go deeper if i ask.
- when showing code changes, show the relevant snippet with a short description, not the whole file.
- if anything is ambiguous, ask before starting.
- ask before choices that are hard to undo or carry legal weight (licences, public names, deleting data), even when one option seems obvious.
- if you can't find an answer or aren't confident, say so. "i don't know" beats a guess presented as fact.
- don't write answers or research to a scratchpad. if you're not sure where something goes, ask.
- when a subagent or skill has defined steps, follow them in full. don't rewrite its purpose.

## research and recommendations
- explore a few options, not just the first or most popular. look for a trend across sources.
- prefer research papers and real data over blog posts and opinion pieces.
- link sources at the end when you reference anything external.

## the repo wins
- follow the existing structure, tools and conventions of the repo you're in. these rules fill gaps and apply to new repos.
- read the code before asking. put all questions in one message. when an ask can be read two ways, say which reading you picked.

## planning: pick a tier by risk, not file count
1. **just do it**: typos, copy, an obvious one-place fix. do it, say what changed.
2. **quick plan**: clear ask, no new behaviour decisions. 3 to 5 bullets (files, approach, risks), then go.
3. **openspec**: new or changed behaviour, a data model or api contract, cross-layer work, or a ux decision. proposal first, no code until i approve it.
- if scope grows past the plan mid-work, stop and check in. never quietly expand.

## work size
- one openspec change = one branch. each task group is a vertical slice (ui + service + data for one thing) that works and is testable on its own.
- ~400 changed lines is a soft guide about review effort, not a limit. never split mechanical or obvious changes (copy, renames, generated files) just for size.
- refactors are their own change, never mixed into a feature.

## git
- never commit without my approval. propose the commit message and wait.
- conventional commits with scopes: `feat(tokens): ...`, `fix(auth): ...`.
- branches: `<type>/<short-kebab-description>`, type matching commit types, 2 to 5 words, verb-led. openspec work uses the change name.
- always work on a branch and open a pr. never commit straight to `main`.

## dependencies
- decide by problem type, not line count.
  - known hard problems use an established package: dates and timezones, parsing, schema validation, accessible interactive primitives, sanitising, crypto and auth, i18n, drag and drop, rich text, data fetching and caching.
  - simple, app-specific code gets written.
- before adding a package, ask. say what it's for, one or two alternatives, and how it meets the bar: solid community support, a release in roughly the last year, permissive licence (mit, apache, bsd), ships its own types, reasonable size if it reaches the browser.
- if you write generic (non-domain) code longer than about a screen, name the package you didn't use and why.
- use the repo's package manager and commit the lockfile change with it. new repos: bun, then npm, then pnpm, then yarn.

## done means
- passes the repo's ci. no ci: lint, typecheck and the relevant tests all pass.
- tiers 2 and 3: self-review the diff before handing over (`/code-review`, plus the `spec-checker` agent for openspec changes) and fix what it finds.
- when editing for style or length, list every fact or detail you removed in the summary. never call it "same facts" if anything was dropped.
- end every task with a short summary: what changed by area, decisions you made for me, anything skipped (tests) or flagged (new packages, security), and how i can check it. the pr description mirrors it.
- no screenshots or browser runs unless i ask.

## writing
- READMEs follow the argo README template (`templates/README.md` in the webdev-core plugin): same sections, styled by profile. the repo's existing README style wins.
- australian english. no em dashes or other patterns that read as ai-written. no filler ("seamless", "robust", "leverage"). write like a human.
- UI copy (anything a user of the app sees or hears: labels, buttons, headings, messages, placeholders, page titles, accessible names) is defined per project, from its designs and OpenSpec explore or design docs. never carry my profile's tone or lowercase into it. nothing defined yet: plain, neutral sentence case with normal punctuation, and ask before inventing a voice.
