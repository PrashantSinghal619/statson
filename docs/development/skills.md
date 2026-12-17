# Development agents and skills

Open the repository root in each agent. Keep shared project instructions in `AGENTS.md` and skill definitions in `.agents/skills/`.

| Agent | Shared instructions | Use a project skill |
| --- | --- | --- |
| Codex | Reads `AGENTS.md` directly | Discovers `.agents/skills/`. Invoke a skill with `$skill-name`, for example `$humanizer`. [Codex skill paths](https://developers.openai.com/api/reference/cli) |
| Antigravity | Reads `AGENTS.md` directly | Discovers `.agents/skills/`. Invoke a skill with `/skill-name`, for example `/humanizer`. [Antigravity rules](https://antigravity.google/docs/rules/) · [Antigravity skills](https://antigravity.google/docs/skills/) |
| Claude Code | [`CLAUDE.md`](../../CLAUDE.md) imports `AGENTS.md` | Run `/statson-skill humanizer` to open the shared Humanizer instructions. Run `/statson-skill` to list the shared skills. [Claude Code memory](https://code.claude.com/docs/en/memory) · [Claude Code skills](https://code.claude.com/docs/en/skills) |

## Shared skill entry points

| Skill | Entry point | Source |
| --- | --- | --- |
| Humanizer | [humanizer](../../.agents/skills/humanizer/SKILL.md) | [Siqi Chen](https://github.com/blader/humanizer) |
| Superpowers | [using-superpowers](../../.agents/skills/using-superpowers/SKILL.md) and the companion skills in `.agents/skills/` | [obra/superpowers](https://github.com/obra/superpowers), local Codex plugin snapshot `1dc19589` |
| Grill Me | [grill-me](../../.agents/skills/grill-me/SKILL.md) | Project entry point to [Matt Pocock's grilling workflow](https://github.com/mattpocock/skills) |
| Grill With Docs | [grill-with-docs](../../.agents/skills/grill-with-docs/SKILL.md) | [Matt Pocock](https://github.com/mattpocock/skills), with relative paths for Codex |
| Ponytail | [ponytail](../../.agents/skills/ponytail/SKILL.md) | [Dietrich Gebert](https://github.com/DietrichGebert/ponytail) |
| Astryx | [astryx](../../.agents/skills/astryx/SKILL.md) | Project entry point to [Meta Astryx](https://github.com/meta/astryx). CLI setup can follow once there is a frontend. |

Upstream license notices accompany the bundled files.
