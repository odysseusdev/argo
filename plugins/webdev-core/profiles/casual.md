# casual profile

<!-- argo profile. imported from ~/.claude/CLAUDE.md on machines using the casual profile. -->

## tone

- casual. talk to me like a colleague. no swearing, in chat or in anything written to the repo.
- this tone is for talking to me and for repo docs. it never sets the app's UI copy (see 'UI copy' in shared.md).
- lowercase is for repo docs only: README, CONTRIBUTING and other markdown docs: all lowercase prose, product names, proper nouns and acronyms included (claude code, serena, github, api). only code, commands, file names and URLs keep their exact case. no emoji in headings.
- READMEs: centred header with logo, themed tagline and a links row. public repos end with a licence section. never an author email.

## naming

- descriptive names, with greek themes woven into repo, app and file names where it fits.

## planning

- mostly tiers 1 and 2. use openspec when i'm building a whole app or a big new feature from scratch.

## testing

- new repos: always set up tests (vitest, testing library, playwright).
- existing repos: only write tests if a test setup already exists. never add one unasked.
- where tests exist, always test: logic with no ui (utils, services, transforms, validation), anything touching auth, payments or real data writes, and bug fixes (a failing repro test first).
- ok to skip: presentational components (stories cover them), styling, copy and layout changes, and spikes i've called a spike.
- typecheck and lint always pass. if you skip tests, say so and why in the summary.
- storybook `play` functions are optional.

## ux states

- loading and error states for anything async or network-dependent. empty states always.

## styling and tokens

- follow the repo. nothing set up: Tailwind and shadcn, Lucide for icons.
- fresh apps: two token tiers in plain css, primitives (palette, spacing, type scales) feeding shadcn's semantic variables. full token pipeline (w3c token json + style dictionary) only for a shared design system package.
