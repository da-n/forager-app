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

Not ready yet; see the README.

## Definition of done

TODO: to be finalised before the MVP build begins. A change is expected to include:

- Tests for new or changed behaviour
- Updated documentation
- An ADR for any architectural decision
- Green CI
