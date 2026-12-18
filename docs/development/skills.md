# Development agents and skills

Open the repository root in each agent. Keep shared project instructions in `AGENTS.md`.

## Install and update skills

From a fresh checkout with Node.js 22.20 or later, run:

```text
npm ci
npm run skills:restore
```

Use `npm.cmd` in Windows PowerShell if script execution policy blocks `npm`. `package-lock.json` pins the npm installer and its dependencies. `skills-lock.json` pins the upstream sources and hashes. The restore command installs into `.agents/skills/` with the lockfile frozen. Run `npm run skills:list` to inspect the installed versions and check for local changes.

To change an upstream pin, re-add the selected skill with an explicit tag or commit, review the lockfile diff, and run the restore command in a fresh checkout. For example:

```text
npm run skills:add -- https://github.com/blader/humanizer/tree/3e5f816b5609c4002aebb69f12c6476fe3347d0a --skill humanizer
```

Commit the updated `skills-lock.json` and any changes to `.gitignore`. The installed upstream files are ignored by Git. Statson's Astryx, Grill Me, and Grill With Docs instructions are checked in because they adapt the upstream guidance to this project. Claude Code's entry point is also checked in. [Vercel skills commands](https://github.com/vercel-labs/skills/blob/main/docs/commands.md)

## Use skills in each agent

| Agent | Shared instructions | Use a project skill |
| --- | --- | --- |
| Codex | Reads `AGENTS.md` directly | Discovers `.agents/skills/`. Invoke a skill with `$skill-name`, for example `$humanizer`. [Codex skill paths](https://developers.openai.com/api/reference/cli) |
| Antigravity | Reads `AGENTS.md` directly | Discovers `.agents/skills/`. Invoke a skill with `/skill-name`, for example `/humanizer`. [Antigravity rules](https://antigravity.google/docs/rules/) · [Antigravity skills](https://antigravity.google/docs/skills/) |
| Claude Code | [`CLAUDE.md`](../../CLAUDE.md) imports `AGENTS.md` | Run `/statson-skill humanizer` to open the shared Humanizer instructions. Run `/statson-skill` to list the shared skills. [Claude Code memory](https://code.claude.com/docs/en/memory) · [Claude Code skills](https://code.claude.com/docs/en/skills) |

## Shared skill entry points

| Skill | Entry point | Source |
| --- | --- | --- |
| Humanizer | `humanizer` | [Siqi Chen](https://github.com/blader/humanizer) |
| Superpowers | `using-superpowers` and its companion skills | [obra/superpowers](https://github.com/obra/superpowers), pinned at `v6.3.0` |
| Grill Me | [grill-me](../../.agents/skills/grill-me/SKILL.md) | Project entry point to [Matt Pocock's grilling workflow](https://github.com/mattpocock/skills) |
| Grill With Docs | [grill-with-docs](../../.agents/skills/grill-with-docs/SKILL.md) | [Matt Pocock](https://github.com/mattpocock/skills), with relative paths for Codex |
| Ponytail | `ponytail` | [Dietrich Gebert](https://github.com/DietrichGebert/ponytail) |
| Astryx | [astryx](../../.agents/skills/astryx/SKILL.md) | Project entry point to [Meta Astryx](https://github.com/meta/astryx). CLI setup can follow once there is a frontend. |
| Founder Skill | Start with `founder-board` for idea validation, or invoke a specific `founder-*` skill | [Jakeschincariol/founder-skill](https://github.com/Jakeschincariol/founder-skill) |
| Startup Git Branching | [startup-git-branching](../../.agents/skills/startup-git-branching/SKILL.md) | Project Git branching strategy for trunk-based work and `exp/` / `spike/` experiments |
