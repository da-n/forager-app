# Contributing

Thanks for your interest in Forager App.

The project is pre-MVP, so its structure will change. Please open an issue to discuss an idea before starting significant work.

## Ground rules

- **Never include real user data.** No real exports, values derived from them, or screenshots of real data in issues, pull requests, tests or commits. Use synthetic fixtures under `testdata/`.
- **Keep secrets out of the repository.** API keys go in `.env`, which is git-ignored.
- **Don't commit registry configuration.** Configure any private npm registry in your user-level `~/.npmrc`.
- **Avoid dependencies that download files outside the npm registry during install** (for example, prebuilt native binaries fetched from GitHub).
- Follow the existing patterns and libraries. If a change needs a new dependency or approach, raise it first.
- Record architectural decisions as an ADR in [docs/adr](docs/adr), using the [template](docs/adr/0000-template.md).
- Follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Development setup

See [Getting started](README.md#getting-started) in the README. Useful scripts:

| Script                                    | What it does                                      |
| ----------------------------------------- | ------------------------------------------------- |
| `npm run dev`                             | Vite client and Hono server together, with reload |
| `npm test` / `npm run test:watch`         | Vitest, once or in watch mode                     |
| `npm run typecheck`                       | TypeScript across client, server and config       |
| `npm run lint`                            | oxlint                                            |
| `npm run format` / `npm run format:check` | Prettier, write or check                          |
| `npm run build` then `npm start`          | Production build, served by the Hono server       |

Tests live next to the code they test, as `*.test.ts` or `*.test.tsx`.

## Definition of done

TODO: to be finalised before the MVP build begins. A change is expected to include:

- Tests for new or changed behaviour
- Updated documentation
- An ADR for any architectural decision
- Green CI
