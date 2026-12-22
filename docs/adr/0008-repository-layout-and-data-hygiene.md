# 0008. Repository layout and data hygiene

- Date: 2026-12-22
- Status: Accepted

## Context

The repository is public, and the app handles a child's data.

## Decision

App code lives in `src/server`, `src/client` and `src/shared`. Throwaway prototypes live in `spikes/` and are deleted at the ready-to-build gate; the evaluation set lives in `eval/`. Real exports and derived data live only in the git-ignored `local-data/`. Fixtures are synthetic or anonymised and live under `testdata/`. CSV and database files are ignored outside `testdata/`. Secret scanning and push protection are enabled.

## Consequences

Contributors must follow the data rules, which are reinforced by .gitignore and the PR template.
