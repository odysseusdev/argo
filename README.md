<div align="center">

<img src="assets/logo.svg" width="96" alt="argo" />

# argo

all hands aboard. a claude code plugin marketplace for building with openspec and serena.

[what is argo?](#what-is-argo) | [what's in it](#whats-in-it) | [getting started](#getting-started) | [updating](#updating) | [contributing](#contributing)

</div>

## what is argo?

a claude code plugin marketplace with two plugins for next.js and asp.net projects: `webdev-core` (use it everywhere) and `azure-devops` (only where you track work in azure devops).

each machine runs one of two profiles:

- **casual**: relaxed tone, playful naming, lighter testing.
- **professional**: formal tone, plain naming, tests always, azure devops work items.

## what's in it

### webdev-core

| piece                                            | what it does                                                                                            | status                                   |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `profiles/shared.md`                             | how claude works with you under every profile: planning tiers, work size, git, dependencies, done means | core                                     |
| `profiles/casual.md`, `profiles/professional.md` | per-profile habits: tone, naming, testing, ux states, .net style (professional)                         | core                                     |
| `skills/install-profile`                         | copies a profile to `~/.claude/argo/` and imports it from `~/.claude/CLAUDE.md`                         | core                                     |
| `templates/AGENTS.md`                            | repo instructions for any agent: structure, code, next.js and asp.net sections, ux                      | core                                     |
| `templates/CLAUDE.md`                            | thin repo file: `@AGENTS.md` plus openspec and serena                                                   | core                                     |
| `templates/README.md`                            | readme skeleton, styled by profile                                                                      | core                                     |
| `templates/openspec-config.casual.yaml`          | suggested `context` and `rules` for casual repos                                                        | core                                     |
| `skills/bootstrap-repo`                          | runs `openspec init`, `serena project create --index`, writes AGENTS.md + CLAUDE.md                     | suggestion                               |
| `agents/spec-checker`                            | checks a finished openspec change against its scenarios before archive                                  | suggestion (try openspec `verify` first) |

### azure-devops

| piece                                         | what it does                                                                     | status                 |
| --------------------------------------------- | -------------------------------------------------------------------------------- | ---------------------- |
| `skills/ado-feature`                          | drafts an azure devops feature (problem, not solution)                           | core                   |
| `skills/ado-user-story`                       | drafts stories with split summary and per-component acceptance criteria          | core                   |
| `skills/ado-bug`                              | drafts a bug with repro steps and current vs expected                            | core                   |
| `skills/devops-to-openspec`                   | turns a feature plus stories already on the board into an openspec change        | suggestion             |
| `skills/openspec-to-devops`                   | turns an openspec change into a feature plus stories, using the two skills above | suggestion             |
| `templates/openspec-config.professional.yaml` | suggested `context` and `rules` for professional repos                           | core                   |

serena and openspec themselves are **not** bundled. install them per their own docs. serena's docs say not to install it via a plugin marketplace.

## getting started

### install

```bash
claude plugin marketplace add odysseusdev/argo
claude plugin install webdev-core@argo
claude plugin install azure-devops@argo   # professional machines only
```

no network access to github? copy this folder onto the machine and use `claude plugin marketplace add /path/to/argo` instead. to update, re-copy the folder, then follow [updating](#updating).

hosting it in a private repo instead: claude code runs git non-interactively, so store a credential first (`gh auth login` then `gh auth setup-git`, an ssh key, or for azure devops a normal `git clone` once so git credential manager saves it).

### first-time setup on a machine

1. install the plugins (above).
2. in claude code, ask "install my argo profile" and say casual or professional. the `install-profile` skill adds this to `~/.claude/CLAUDE.md`:
    ```
    @~/.claude/argo/shared.md
    @~/.claude/argo/casual.md   # or professional.md
    ```
3. start a new session and check both files loaded. run `/memory` in the cli (the vs code extension only shows auto-memory, not imports), or ask claude what the profile says about something.
4. in each repo, ask claude to bootstrap it (`bootstrap-repo`).

### per-repo registration (optional)

from inside a project repo, so anyone who opens it gets the marketplace offered:

```bash
claude plugin marketplace add odysseusdev/argo --scope project
```

commit the `.claude/settings.json` it writes.

## updating

`version` is left out of `plugin.json` on purpose, so installs track commits. `marketplace update` only refreshes the catalog, so updating takes two steps:

```bash
claude plugin marketplace update argo
claude plugin update webdev-core@argo
claude plugin update azure-devops@argo   # professional machines only
```

then restart claude code. you can also turn on auto-update for the marketplace under marketplaces in `/plugin`.

## contributing

see [CONTRIBUTING.md](CONTRIBUTING.md).

## licence

mit. see [LICENSE](LICENSE).
