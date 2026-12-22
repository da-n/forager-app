# Forager App

_Forage through your baby's data. An unofficial explorer for Huckleberry app exports._

> **Status: pre-MVP.** The project is in planning and groundwork. There is nothing to run yet.

Forager App is a small web app that you run on your own computer. It reads the CSV export from the Huckleberry baby-tracking app, computes stats and shows them on a dashboard. You can also ask an AI model questions about your data and get answers and charts back. Only daily summaries are sent to the AI, never individual entries or notes, and you can see exactly what was sent.

## Disclaimers

- **Unofficial.** Not affiliated with, endorsed by or sponsored by Huckleberry. "Huckleberry" is used only to describe the export format this app reads.
- **Not medical advice.** Insights and AI answers about sleep, feeding or health are for information only. Talk to a health professional about any concerns.
- **Personal, non-commercial project.** Provided as is, with no warranty. Use at your own risk (see [LICENSE](LICENSE)).

## Principles

- **Runs locally.** The app runs on `localhost` and isn't hosted anywhere. Your data stays on your computer, in memory. No telemetry.
- **Deterministic where it matters.** Parsing and every number on the dashboard come from tested code, not from an AI.
- **Transparent AI.** The AI receives your question plus a daily summary table, never raw entries or notes. Every request is logged, and you can view it in the app.

## Tech stack

- TypeScript throughout
- React + Vite, [Mantine](https://mantine.dev/) components
- Node + [Hono](https://hono.dev/) server
- Vega-Lite charts
- A remote AI provider API (paid access recommended; free tiers may train on your data)

Decisions and their reasons are recorded in [docs/adr](docs/adr).

## Getting started

Not ready for use yet. To run the development build:

1. Install Node 22.18 or later. The server runs TypeScript directly using Node's built-in type stripping.
2. `npm install`
3. `npm run dev`, then open the local URL Vite prints. This starts the Vite client and the Hono server (on `127.0.0.1:8787`) together.

To run the production build: `npm run build`, then `npm start`, then open http://127.0.0.1:8787.

Later, you'll also copy `.env.example` to `.env` and add your AI API key.

If you use a private npm registry or mirror, configure it in your user-level `~/.npmrc`, not in the project.

## Repository layout

```
src/server/       Hono API: CSV parsing, insights, AI calls, audit log
src/client/       React app
src/shared/       Types shared by server and client
eval/             AI evaluation questions and expected answers (synthetic data only)
spikes/           Throwaway prototypes; never part of the app
docs/adr/         Architecture decision records
local-data/       Git-ignored; your real exports and local results
```

## Your data and this repository

This is a public repository. **Never commit a real export, or anything derived from one** (values, expected answers, screenshots). Git history is permanent.

- Keep real exports in `local-data/`, which is git-ignored.
- Test fixtures must be synthetic or anonymised, and live under `testdata/`.
- As a safety net, `.gitignore` ignores all CSV and database files outside `testdata/`.

## Contributing

Contributions are welcome once the MVP takes shape. See [CONTRIBUTING.md](CONTRIBUTING.md). Report security issues as described in [SECURITY.md](SECURITY.md).

## Licence

[MIT](LICENSE)
