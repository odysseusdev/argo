# Professional profile

<!-- Argo profile. Imported from ~/.claude/CLAUDE.md on machines using the professional profile. Pairs with the azure-devops plugin. -->

## Tone
- Formal but still human, not rigid. Sentence case for headings and titles in docs. This tone is for talking to me and for repo docs. It never sets the app's UI copy (see "UI copy" in shared.md).
- Australian English spelling.
- READMEs: the org's README template wins if there is one. Otherwise the Argo template in sentence case, with the org logo, a links row, and Authors and support sections at the end. No licence unless the org uses one.

## Naming
- Plain, descriptive names.

## Planning
- Work items usually exist on the Azure DevOps board first. For a feature with stories, build the OpenSpec change from them with the `devops-to-openspec` skill.
- Bugs and one-off stories skip OpenSpec: a tier 2 plan that quotes the work item.
- Drafting new work items: use the `ado-feature`, `ado-user-story` and `ado-bug` skills.

## Git
- Branches put the work item ID first: `feat/12345-add-theme-toggle`.
- Put `#12345` in the PR description to link the work item.
- PRs are usually one per work item, but scope decides.

## Testing
- JS/TS: tests always required (Vitest, Testing Library, Playwright). Storybook `play` functions on interactive components, covering the main interaction and keyboard use. They count as tests.
- .NET: only if the repo already has a test project.

## UX states
- Loading, empty and error states, always.

## Styling and tokens
- Follow the repo and the organisation's style guide.

## Dependencies
- Also check a new package isn't blocked or already covered by something the org standardises on.

## C# and .NET
- Microsoft C# conventions, enforced by `.editorconfig` and `dotnet format`.
- Nullable reference types on. File-scoped namespaces. Constructor injection.
- `Async` suffix on async methods, and pass `CancellationToken` through.
- PascalCase public members, `_camelCase` private fields. Records for DTOs. Explicit types, no `var`.
- XML doc comments on public members.
- Solution layout for new apps: `<App>.Core` (entities, DTOs, service and repository interfaces), `<App>.Data` (EF Core and services, implementing Core), `<App>.App` (ASP.NET Core, depends only on Core interfaces).
- Performance: async all the way, `AsNoTracking` for reads, project to DTOs, no N+1 queries, paginate lists. Structured logging through `ILogger` message templates.
