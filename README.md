# Statson

Statson is an early concept for a sports web app that helps fans catch up after games. It would cover final scores, results, and stats, with AI features for exploring what happened and looking ahead to upcoming matches. Updates can arrive an hour after a game or the following day. The scope centers on completed games and excludes live scores, in-game predictions, and wagering.

**Status** · Interactive prototype. The sports, competitions, and features are provisional.

## Getting Started with Development

### Prerequisites

- Git
- Node.js 22.20.0 or later, with npm

### Clone and install

```bash
git clone https://github.com/PrashantSinghal619/statson.git
cd statson
npm ci
npm run skills:restore
npm run skills:list
```

Open the repository root in Codex, Antigravity, or Claude Code. See the [development agent guide](docs/development/skills.md) for skill invocation and maintenance.

### Run the prototype locally

When your checkout includes the prototype, verify the `dev` and `build` scripts are available in `package.json`. Check for an existing Portless route before starting the app:

```bash
npx --yes portless@0.17.0 list
```

If the Statson route is absent, start the prototype:

```bash
npx --yes portless@0.17.0 statson npm run dev
```

Open [https://statson.localhost](https://statson.localhost) once Portless reports the app is ready. Press Ctrl+C in the terminal that started the preview to stop it. Run `npm run build` to verify the production build.

### Windows notes

In PowerShell, use `npm.cmd` and `npx.cmd` in place of `npm` and `npx`. If OpenSSL is missing from PATH and Git for Windows is installed in its default location, add its tools to the current terminal session:

```powershell
$env:Path = 'C:\Program Files\Git\usr\bin;' + $env:Path
```

The Windows preview command is `npx.cmd --yes portless@0.17.0 statson npm.cmd run dev`.

Demo fixtures and forecasts are illustrative. Tally answers supported queries and builds comparison charts from the fixture data. Saves, quiz answers, and poll votes are stored in the browser.

- [Original project brief](docs/product/initial-draft.md)
- [AI ideas and open product questions](docs/product/brainstorm.md)
- [Install and maintain project skills](docs/development/skills.md)

The repository follows GitHub’s [README convention](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes) and keeps longer material under `docs/`. Product drafts live in `docs/product/` and setup notes in `docs/development/`. Run `npm ci` and `npm run skills:restore` to install the locked skills into `.agents/skills/`.
