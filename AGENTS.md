# Statson project instructions

Statson is in product discovery. Read `docs/product/initial-draft.md` for the original brief and `docs/product/brainstorm.md` for working ideas. Record decisions when the user makes them.

The repository uses `.agents/skills/` for project skills. Run `npm ci` and `npm run skills:restore` in a fresh checkout to install the locked upstream skills. When asked to use a skill, open its `SKILL.md` and resolve its supporting files from that folder. The entry points and sources are listed in `docs/development/skills.md`.

If agents work in parallel, use separate Git worktrees for overlapping changes. When handing work to another agent, include the branch, relevant paths, decisions, and the checks already run.

Use Portless whenever serving a local web app. Reuse a working route, prefer HTTPS, and verify the stable `.localhost` URL before sharing it.
