# contributing to argo

thanks for pitching in. argo is a small plugin marketplace, so the process is light.

## before you start

- open an issue first for anything that changes how a skill, agent or profile behaves. typos and obvious fixes can go straight to a pr.
- keep one change per pr. refactors get their own pr, never mixed into a feature.

## branches and commits

- never commit to `main`. branch as `<type>/<short-kebab-description>`, verb-led, 2 to 5 words, e.g. `fix/correct-install-command`.
- use conventional commits with a scope: `feat(webdev-core): added readme skill`, `fix(azure-devops): ...`, `docs(repo): ...`, `chore(repo): ...`.

## validate before you push

```bash
claude plugin validate .
claude plugin validate ./plugins/webdev-core
claude plugin validate ./plugins/azure-devops
```

all three need to pass.

## writing style

- australian english. no em dashes, no filler words ("seamless", "robust", "leverage").
- markdown docs use all lowercase prose, including product names, proper nouns and acronyms. only code, commands, file names and urls keep their exact case.
- no emoji in headings.
- `version` stays out of `plugin.json` on purpose, so installs track commits. please don't add it.

## opening a pr

- say what changed by area, any decisions you made, and how to check it.
- if you change an install command in the readme, run it to make sure it still works.

## licence

by contributing, you agree your work is released under the [mit licence](LICENSE).
