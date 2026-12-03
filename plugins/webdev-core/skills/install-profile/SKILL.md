---
description: install or update Jimmy's argo profile (casual or professional) into the user-level ~/.claude/CLAUDE.md. use when asked to install, set up, update or switch the argo profile on a machine.
---

# install profile

copy the argo profile files to `~/.claude/argo/` and import them from `~/.claude/CLAUDE.md`. each machine gets one profile: casual or professional.

1. **pick the profile.** if the user didn't say, check `~/.claude/CLAUDE.md` for an existing argo import. still unclear: ask "casual or professional?". never guess.
2. **copy files.** copy `${CLAUDE_PLUGIN_ROOT}/profiles/shared.md` and the chosen `casual.md` or `professional.md` into `~/.claude/argo/`, overwriting older copies there. never copy both profiles onto one machine.
3. **import them.** `~/.claude/CLAUDE.md` should contain these two lines (create the file if missing):

   ```
   @~/.claude/argo/shared.md
   @~/.claude/argo/<casual|professional>.md
   ```

   if the file has other content, keep it and add the lines at the top. show the diff and wait for a yes before writing. if it imports the other profile, show the swap and ask.
4. **professional only.** check the `azure-devops` plugin is installed (`/plugin`). if not, tell the user the install command from the argo README. don't install it yourself.
5. **report** what was copied and changed, and remind the user to start a new session (or run `/memory`) so the profile loads.
