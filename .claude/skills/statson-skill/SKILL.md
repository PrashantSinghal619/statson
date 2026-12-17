---
name: statson-skill
description: Load a named Statson project skill from the repository's shared skill library.
---

Treat the first word of `$ARGUMENTS` as the skill's folder name and the remaining text as task context. Find the repository root containing `AGENTS.md` and `.agents/skills/`.

Match the name against the immediate children of `.agents/skills/` that contain a `SKILL.md`. If the name is missing or unknown, list the available names and let the user choose. Otherwise, read and follow that skill's `SKILL.md`. Resolve supporting files relative to the selected skill's own directory.
