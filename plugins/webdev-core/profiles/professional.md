# professional profile

<!-- argo profile. imported from ~/.claude/CLAUDE.md on machines using the professional profile. pairs with the azure-devops plugin. -->

## tone
- formal but still human, not rigid. sentence case for headings, titles and UI copy.
- Australian English spelling.
- READMEs: the org's README template wins if there is one. otherwise the argo template in sentence case, with the org logo, a links row, and Authors and Support sections at the end. no licence unless the org uses one.

## naming
- plain, descriptive names.

## planning
- work items usually exist on the Azure DevOps board first. for a feature with stories, build the OpenSpec change from them with the `devops-to-openspec` skill.
- bugs and one-off stories skip OpenSpec: a tier 2 plan that quotes the work item.
- drafting new work items: use the `ado-feature`, `ado-user-story` and `ado-bug` skills.

## git
- branches put the work item ID first: `feat/12345-add-theme-toggle`.
- put `#12345` in the PR description to link the work item.
- PRs are usually one per work item, but scope decides.

## testing
- JS/TS: tests always required (Vitest, Testing Library, Playwright). Storybook `play` functions on interactive components, covering the main interaction and keyboard use. they count as tests.
- .NET: only if the repo already has a test project.

## UX states
- loading, empty and error states, always.

## styling and tokens
- follow the repo and the organisation's style guide.

## dependencies
- also check a new package isn't blocked or already covered by something the org standardises on.

## C# and .NET
- Microsoft C# conventions, enforced by `.editorconfig` and `dotnet format`.
- nullable reference types on. file-scoped namespaces. constructor injection.
- `Async` suffix on async methods, and pass `CancellationToken` through.
- PascalCase public members, `_camelCase` private fields. records for DTOs. explicit types, no `var`.
- XML doc comments on public members.
- solution layout for new apps: `<App>.Core` (entities, DTOs, service and repository interfaces), `<App>.Data` (EF Core and services, implementing Core), `<App>.App` (ASP.NET Core, depends only on Core interfaces).
- performance: async all the way, `AsNoTracking` for reads, project to DTOs, no N+1 queries, paginate lists. structured logging through `ILogger` message templates.
