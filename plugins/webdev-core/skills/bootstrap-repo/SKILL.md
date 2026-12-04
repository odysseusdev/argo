---
description: Set up the current repo for the OpenSpec + Serena workflow. Use when asked to bootstrap, onboard or set up a repo for Claude, or when a repo has no openspec/ folder or .serena/project.yml yet.
---

<!-- SUGGESTION: fills a real gap (stock tools need 3 separate setup steps per repo). Delete if you'd rather do it by hand. -->

Set up this repo in this order. Show each command before running it and stop if one fails.

1. **Check tools.** Run `openspec --version` and `serena --version`. If either is missing, stop and point the user at the setup guide. Do not install them yourself.

2. **Detect stack.** Look for `package.json` with `next` (Next.js), `*.sln` / `*.csproj` (ASP.NET), or both.

3. **OpenSpec.** If there is no `openspec/` folder, run `openspec init --tools claude`. If one exists, run `openspec update` instead. OpenSpec 2.1+ installs its skills globally (it reports `~/.agents/skills/`). Report what init printed. Then check `ls ~/.claude/skills | grep openspec`: if the skills aren't there, tell the user to link them with `for d in ~/.agents/skills/openspec*; do ln -s "$d" ~/.claude/skills/; done` (don't run it yourself). Do not touch existing specs or changes. If `openspec/config.yaml` has no `context`, offer the matching config template: `${CLAUDE_PLUGIN_ROOT}/templates/openspec-config.casual.yaml` for the casual profile, or the `azure-devops` plugin's `openspec-config.professional.yaml` for the professional profile. Tell which profile is active from the argo import in `~/.claude/CLAUDE.md`; if unclear, ask. Show the diff before writing.

4. **Serena project.** If there is no `.serena/project.yml`, run `serena project create --index`. If several languages are detected, enable `typescript` for Next.js and `csharp` for ASP.NET. For very large TS repos, suggest raising `ls_specific_settings.typescript.indexing_timeout` and `indexing_start_grace` in `.serena/project.yml`.

5. **Serena permission.** Read `.claude/settings.json` in the repo (it may not exist yet). If `permissions.allow` already has `"mcp__serena"`, skip. Otherwise offer to add it, create the file or key if missing, and keep existing entries untouched. Show the diff and get a yes before writing.

6. **Trust check.** Read `~/.serena/serena_config.yml` (Windows: `%USERPROFILE%\.serena\serena_config.yml`). If `trusted_project_path_patterns` doesn't cover this repo, tell the user the exact pattern to add. Do not edit that file yourself.

7. **AGENTS.md and CLAUDE.md.** Shared repo instructions live in `AGENTS.md` (read by every agent); `CLAUDE.md` only imports it and adds Claude-only bits.
   - No `AGENTS.md`: copy `${CLAUDE_PLUGIN_ROOT}/templates/AGENTS.md`, keep only the stack sections that apply: `typescript` for any TS repo, `react` for any React app, `nextjs` only for Next.js, `aspnet` for .NET (a mixed repo keeps several), and fill the TODO lines from what you can see (scripts in package.json, test setup, solution file). For any stack none of those cover, drop all stack sections and write a short one from the repo. Drop template lines that don't fit: no server code means no server-layer lines, and security and logging shrink to what applies (no secrets committed, sanitise rendered HTML). Leave any TODO you can't answer and list them.
   - `AGENTS.md` exists: don't overwrite it. Show a diff of what you'd add and ask.
   - No `CLAUDE.md`: copy `${CLAUDE_PLUGIN_ROOT}/templates/CLAUDE.md`.
   - `CLAUDE.md` exists without `@AGENTS.md`: show a diff that adds it at the top and ask. If it holds content that belongs in `AGENTS.md`, propose the move; don't do it unasked.
   - Existing repo conventions win. Where the repo clearly does something differently from the template, write the repo's way, not the template's.

8. **README.** No `README.md`, or only a stub: offer `${CLAUDE_PLUGIN_ROOT}/templates/README.md`, styled by the active profile, with sections filled from what you can see. Ask before writing. An existing real README stays as it is.

9. **Report** in a short list: what was created, what was skipped, and anything the user still needs to do.
