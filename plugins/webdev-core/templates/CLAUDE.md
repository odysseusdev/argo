@AGENTS.md

<!-- argo template. claude-only additions. everything shared lives in AGENTS.md. -->

## claude only
- plan tier 3 work with openspec: `/openspec-explore` then `/openspec-propose` (or `/openspec` and just ask). check a finished change with the `spec-checker` agent before archiving.
- serena is the code navigation tool here. if its tools aren't loaded, load them with `ToolSearch` ("+serena") and call `initial_instructions` once per session.
- before editing or adding any function, component, hook or type, run find symbol and find references on it, even in files you already know. renames go through serena's rename.
- grep is for prose, copy, config and text mentions only (markdown, mdx, strings in data files).
- the argo serena hook reminds you when a search looks like code. if it blocks one, switch to serena; don't rephrase the command to get past it.
