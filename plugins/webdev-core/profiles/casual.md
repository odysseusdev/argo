# casual profile

<!-- argo profile. imported from ~/.claude/CLAUDE.md on machines using the casual profile. -->

## tone
- casual. talk to me like a colleague. no swearing, in chat or in anything written to the repo.
- UI copy is casual too unless the repo says otherwise.
- README, CONTRIBUTING and other markdown docs: lowercase prose. acronyms, URLs, IDs, code, proper nouns and product names keep their normal case (Claude Code, GitHub, Australian). no emoji in headings.
- READMEs: centred header with logo, themed tagline and a links row. public repos end with a licence section. never an author email.

## naming
- descriptive names, with Greek themes woven into repo, app and file names where it fits.

## planning
- mostly tiers 1 and 2. use OpenSpec when I'm building a whole app or a big new feature from scratch.

## testing
- new repos: always set up tests (Vitest, Testing Library, Playwright).
- existing repos: only write tests if a test setup already exists. never add one unasked.
- where tests exist, always test: logic with no UI (utils, services, transforms, validation), anything touching auth, payments or real data writes, and bug fixes (a failing repro test first).
- OK to skip: presentational components (stories cover them), styling, copy and layout changes, and spikes I've called a spike.
- typecheck and lint always pass. if you skip tests, say so and why in the summary.
- Storybook `play` functions are optional.

## UX states
- loading and error states for anything async or network-dependent. empty states always.

## styling and tokens
- follow the repo. nothing set up: Tailwind.
- fresh apps: two token tiers in plain CSS, primitives (palette, spacing, type scales) feeding shadcn's semantic variables. full token pipeline (W3C token JSON + Style Dictionary) only for a shared design system package.
