# argo

Claude Code plugin marketplace for an OpenSpec + Serena workflow on Next.js and ASP.NET projects. Two plugins: `webdev-core` (everywhere) and `azure-devops` (only where you track work in Azure DevOps).

Each machine uses one of two profiles:
- **casual**: relaxed tone, playful naming, lighter testing.
- **professional**: formal tone, plain naming, tests always, Azure DevOps work items.

## what's in it

### webdev-core

| piece | what it does | status |
|---|---|---|
| `profiles/shared.md` | how Claude works with you under every profile: planning tiers, work size, git, dependencies, done means | core |
| `profiles/casual.md`, `profiles/professional.md` | per-profile habits: tone, naming, testing, UX states, .NET style (professional) | core |
| `skills/install-profile` | copies a profile to `~/.claude/argo/` and imports it from `~/.claude/CLAUDE.md` | core |
| `templates/AGENTS.md` | repo instructions for any agent: structure, code, Next.js and ASP.NET sections, UX | core |
| `templates/CLAUDE.md` | thin repo file: `@AGENTS.md` plus OpenSpec and Serena | core |
| `templates/openspec-config.casual.yaml` | suggested `context` and `rules` for casual repos | draft, unverified keys |
| `skills/bootstrap-repo` | runs `openspec init`, `serena project create --index`, writes AGENTS.md + CLAUDE.md | suggestion |
| `agents/spec-checker` | checks a finished OpenSpec change against its scenarios before archive | suggestion (try OpenSpec `verify` first) |

### azure-devops

| piece | what it does | status |
|---|---|---|
| `skills/ado-feature` | drafts an Azure DevOps feature (problem, not solution) | core |
| `skills/ado-user-story` | drafts stories with split summary and per-component acceptance criteria | core |
| `skills/ado-bug` | drafts a bug with repro steps and current vs expected | core |
| `skills/devops-to-openspec` | turns a feature plus stories already on the board into an OpenSpec change | suggestion |
| `skills/openspec-to-devops` | turns an OpenSpec change into a feature plus stories, using the two skills above | suggestion |
| `templates/openspec-config.professional.yaml` | suggested `context` and `rules` for professional repos | draft, unverified keys |

Serena and OpenSpec themselves are **not** bundled. Install them per their own docs. Serena's docs say not to install it via a plugin marketplace.

## install

```bash
claude plugin marketplace add <your-github-user>/argo
claude plugin install webdev-core@argo
claude plugin install azure-devops@argo   # professional machines only
```

No network access to GitHub? copy this folder onto the machine and use `claude plugin marketplace add /path/to/argo` instead. re-copy to update.

Hosting it in a private repo instead: Claude Code runs git non-interactively, so store a credential first (`gh auth login` then `gh auth setup-git`, an SSH key, or for Azure DevOps a normal `git clone` once so Git Credential Manager saves it).

## first-time setup on a machine

1. install the plugins (above).
2. in Claude Code, ask "install my argo profile" and say casual or professional. the `install-profile` skill adds this to `~/.claude/CLAUDE.md`:
   ```
   @~/.claude/argo/shared.md
   @~/.claude/argo/casual.md   # or professional.md
   ```
3. start a new session and run `/memory` to check both files loaded.
4. in each repo, ask Claude to bootstrap it (`bootstrap-repo`).

## per-repo registration (optional)

From inside a project repo, so anyone who opens it gets the marketplace offered:

```bash
claude plugin marketplace add <same source as above> --scope project
```

Commit the `.claude/settings.json` it writes.

## updating

`version` is left out of `plugin.json` on purpose, so installs track commits. Pull changes with `/plugin marketplace update argo`, or turn on auto-update for it under Marketplaces in `/plugin`.

## validate before pushing

```bash
claude plugin validate .
claude plugin validate ./plugins/webdev-core
claude plugin validate ./plugins/azure-devops
```
