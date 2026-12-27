# Tasks

## 1. README purpose line

Blocked by: none
Delivers: one short line under the README title saying what the repository is for.

- [ ] 1.1 Add the line under the title in README.md.
- [ ] 1.2 Verify: `grep -Fx "A small Node.js repository of simple JavaScript functions used to trial the change agent." README.md`, `git diff --check` and `env -u GITHUB_TOKEN -u GH_TOKEN npm test`.

## 2. Review and ship

- [ ] 2.1 Review the diff against the proposal; confirm only the README changed.
- [ ] 2.2 Validate: `env -u GITHUB_TOKEN -u GH_TOKEN openspec validate readme-repo-purpose --strict`; archive the change; open the PR.
