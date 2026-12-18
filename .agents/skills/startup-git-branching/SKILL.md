---
name: startup-git-branching
description: Use when branching, committing product or tech-stack experiments, pivoting architecture, or isolating parallel agent work in an early-stage repository.
---

# Startup Git Branching

## Overview

Use lightweight trunk-based development on `main` paired with disposable experiment branches (`exp/` and `spike/`) so the team can iterate fast, compare architectures side by side, and discard failed bets without merge tax.

## When to Use

- Starting new product features, fixes, or UI/architecture concepts
- Testing a new framework, database, or library
- Comparing two technical approaches from the same baseline
- Isolating work from multiple coding agents running in parallel

**Do not** introduce GitFlow (`develop`, `release/*`, `hotfix/*`) while the product and stack are still shifting.

## Branch Types

| Prefix | Purpose | Lifetime | Merge back to `main`? |
| --- | --- | --- | --- |
| `main` | Always runnable/deployable baseline | Permanent | — |
| `feat/<name>` | Committed product capability | Hours to 2–3 days | Yes (squash-merge) |
| `fix/<name>` | Bugfix against `main` | Hours | Yes (squash-merge) |
| `exp/<name>` | New concept, architecture, or full-stack candidate | Days (time-boxed) | Only if chosen as the winner; otherwise archive/delete |
| `spike/<name>` | Throwaway tech-stack probe or benchmark | Hours to 1–2 days | Never directly; rewrite cleanly from `main` or cherry-pick |

## Core Rules

1. **Keep `main` clean and runnable.** Never land half-broken architectural experiments directly on `main`.
2. **Branch competing concepts from the same base commit.** When evaluating alternatives (e.g., `exp/vite-prototype` vs. `exp/nextjs-app`), branch both from the same `main` commit for an apples-to-apples comparison.
3. **Treat `exp/` and `spike/` as disposable.**
   - If an experiment loses or is superseded, delete it (`git branch -D exp/<name>`).
   - If you want to keep a reference before deleting, tag it first: `git tag archive/<name> exp/<name>`.
   - If an experiment wins, squash-merge it into `main` (or re-implement cleanly on a fresh `feat/` branch if the history is messy).
4. **Tag before major pivots.** Before landing a breaking stack change on `main`, create a lightweight tag (e.g., `git tag pre-<pivot-name>`).
5. **Squash-merge noisy branches.** Collapse `"wip"` commits into a single clear commit on `main`.

## Parallel Agents & Worktrees

- Use `git worktree` instead of `git stash` when comparing two branches side by side or running agents in parallel:
  ```bash
  git worktree add ../<repo>-<name> exp/<name>
  ```
- Remove worktrees when done (`git worktree remove ../<repo>-<name>`).

## Common Mistakes

- **Letting `exp/` or `feat/` branches drift for weeks:** Rebase or decide (merge vs. kill) within a few days.
- **Merging raw `spike/` history into `main`:** Extract the validated design onto a clean branch instead of importing throwaway hacks.
- **Experimenting directly on `main`:** Always cut `exp/<name>` or `spike/<name>` before large architectural changes.
