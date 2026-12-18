# Statson

Statson is an early concept for a sports web app that helps fans catch up after games. It would cover final scores, results, and stats, with AI features for exploring what happened and looking ahead to upcoming matches. Updates can arrive an hour after a game or the following day. The scope centers on completed games and excludes live scores, in-game predictions, and wagering.

**Status** · Product discovery. The sports, competitions, features, and technical stack are provisional.

## Getting Started with Development

### Prerequisites

- Git
- Node.js 22.20.0 or later, with npm

### Clone and install

In PowerShell:

```powershell
git clone https://github.com/PrashantSinghal619/statson.git
cd statson
npm.cmd ci
npm.cmd run skills:restore
npm.cmd run skills:list
```

On macOS or Linux, use `npm` in place of `npm.cmd` for the install and skill commands.

Open the repository root in Codex, Antigravity, or Claude Code. See the [development agent guide](docs/development/skills.md) for skill invocation and maintenance.

### Run the prototype locally

When your checkout includes the prototype, verify the `preview:local` and `build` scripts are available in `package.json`. Check for an existing Portless route before starting the app:

```powershell
npx.cmd --yes portless@0.17.0 list
```

If the Statson route is absent, start the prototype:

```powershell
$env:Path = 'C:\Program Files\Git\usr\bin;' + $env:Path
npm.cmd run preview:local
```

Open [https://statson.localhost](https://statson.localhost) once Portless reports the app is ready. Press Ctrl+C in the terminal that started the preview to stop it. Run `npm.cmd run build` to verify the production build.

- [Original project brief](docs/product/initial-draft.md)
- [AI ideas and open product questions](docs/product/brainstorm.md)
- [Install and maintain project skills](docs/development/skills.md)

The repository follows GitHub’s [README convention](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes) and keeps longer material under `docs/`. Product drafts live in `docs/product/` and setup notes in `docs/development/`. Run `npm ci` and `npm run skills:restore` to install the locked skills into `.agents/skills/`.
