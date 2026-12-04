# AGENTS.md

<!-- argo template. instructions for any coding agent in this repo (Claude Code, Copilot, Codex, Cursor).
keep it short: only what an agent can't work out from the code. existing repo conventions win over anything below.
bootstrap-repo fills the TODOs and keeps only the stack sections that apply (typescript, react, nextjs, aspnet). -->

## stack
- TODO: framework and version, package manager, styling, data layer, test tools

## commands
- dev: `TODO`
- build: `TODO`
- lint: `TODO`
- typecheck: `TODO`
- unit tests: `TODO`
- e2e tests: `TODO`

## structure
- thin entry layer: routes, pages and controllers only wire things together.
- UI layered by reuse, narrowest first: feature (one page or flow) → domain (one content type) → layout (app shell) → shared (small reusable bits) → primitives (design system base). put a component at the narrowest level that uses it; move it wider when a second consumer appears.
- dependencies point toward the base: primitives never import features, shared never imports a domain.
- non-UI code grouped by kind: data and config, types, helpers, stateful logic (hooks, services). never inside component folders.
- keep together what changes together: stories, unit tests and styles sit next to the component. e2e tests in a top-level `e2e/`.
- the root holds only config and docs.
- server code has three layers, calls only go down: **entry** (validate input with a schema, check auth, call one service, map the result to a response) → **service** (business rules, no HTTP objects) → **data access** (the only layer that touches a database or external system, one module per system).
- one error shape: services raise typed errors, the entry layer maps them to status codes and a consistent body.
- TODO: repo-specific map (where things live, if it differs from the above)

## code
- formatting: the repo's formatter and lint config first (Prettier, ESLint, `.editorconfig`, `dotnet format`). where nothing is set up: semicolons, opening braces on the same line, blank lines between logical blocks.
- file names: kebab-case everywhere.
- names: full and descriptive. clarity over brevity. no single-letter names and no shortening for the sake of it. only widely known abbreviations like `id`, `url`, `api`.
- exports: named by default. default exports only where the framework requires them. no re-export `index.ts` files inside an app; one `index.ts` only as a package's public entry. export only what's used elsewhere.
- comments: full JSDoc on every function and class, with `@param` and `@returns`. single-line `/** */` on consts, interfaces and types. `//` only where the logic isn't obvious.
- errors: never swallow them. handle them, or rethrow with useful context.
- async: `async`/`await` over promise chains.
- security: secrets only from env or a secret store, never committed or logged. check authorisation in the service layer for every action, not just in the UI. parameterised queries only. sanitise before rendering any HTML.
- logging: structured logs with levels through the repo's logger, with request or correlation ID. never log secrets or personal information. no stray `console.log`.

<!-- stack: typescript (any TypeScript repo; bootstrap keeps only the sections that apply) -->
## typescript
- TypeScript `strict`. explicit types everywhere: variables, parameters, return types, class properties. avoid `any`. narrow with checks, parse outside data with zod, use `satisfies` instead of casting. `as const` is fine. a real `as` only with a `//` saying why. never `as any`, `as unknown as X`, or `!` without a reason. new repos also turn on `noUncheckedIndexedAccess`.
- named functions use the `function` keyword, not arrow functions assigned to a `const`. arrow functions are fine as callbacks (`.map()`, `.filter()`).
- `const` unless reassignment is genuinely needed. prefer immutable updates (`[...items, item]`, `{ ...object, key: value }`) over mutation.
- ES modules only (`import`/`export`), no CommonJS.
- tests: Vitest, next to the code.
<!-- /stack: typescript -->

<!-- stack: react (any React app: Next.js, Vite or Astro islands; bootstrap keeps only the sections that apply) -->
## react
- icons: Lucide (`lucide-react`, shadcn's default), unless the repo already uses another set.
- components: function components. props as `type XProps` extending `ComponentProps<>` (or the base component's props), destructured, `...props` passed through last.
- state, first that fits: server data stays on the server (TanStack Query only when client fetching is genuinely needed, never copied into a global store) → shareable UI state in the URL → `useState`/`useReducer` → context for small cross-tree things → Zustand only for real global client state.
- forms: React Hook Form + zod, one schema shared by client and server, the server always re-validates where there is one.
- tokens and styling: components only use semantic tokens, never raw values or primitives.
- stories: CSF3, args-based, next to the component. one story per meaningful state (variants, disabled, loading, empty, error, edge content), named after the state. `tags: ['autodocs']` on every meta.
- tests: Testing Library (query by role first), Playwright + `@axe-core/playwright` for e2e and accessibility scans, MSW for network mocks.
- performance: lazy-load heavy client pieces. no memoising until measured.
<!-- /stack: react -->

<!-- stack: nextjs (Next.js only; bootstrap keeps only the sections that apply) -->
## next.js
- data: server components call services directly for reads. server actions for mutations from our own UI. route handlers only for external callers and webhooks. mark server-only modules with `server-only`. config from one typed module, not scattered `process.env` reads.
- forms: server actions return field errors in one consistent shape.
- performance: server components by default, `use client` only at the leaves. parallel fetches, no waterfalls. framework image and font handling.
<!-- /stack: nextjs -->

<!-- stack: aspnet (.NET only; bootstrap keeps only the sections that apply) -->
## asp.net
- solution: `<App>.Core` (entities, DTOs, service and repository interfaces), `<App>.Data` (EF Core and services, implementing Core), `<App>.App` (ASP.NET Core, depends only on Core interfaces).
- explicit types, no `var`.
- validation at the boundary. errors returned as ProblemDetails.
- TODO: DI registration pattern, config and secrets (user-secrets, appsettings.*)
<!-- /stack: aspnet -->

## UX
- accessibility: WCAG 2.2 AA minimum. touch targets at least 24px, ideally 44px.
- every async view has loading and error states. every list or collection has an empty state.
- errors: field errors inline next to the field (wired with `aria-describedby`), shown on blur or submit, input kept. action results as a toast announced to screen readers; undo over a confirm dialog for destructive actions. failed sections show an inline error with retry. messages say what happened and what to do next. never show raw errors or stack traces.
- responsive: mobile-first, design system breakpoints and tokens only, no sideways scroll at 320px wide, container queries for components that sit in slots of different widths.
