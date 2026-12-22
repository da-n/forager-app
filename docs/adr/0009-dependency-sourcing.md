# 0009. Dependency sourcing

- Date: 2026-12-22
- Status: Accepted

## Context

Contributors may install packages from the public npm registry or through a private mirror. The repository is public, so it mustn't contain any private registry details.

## Decision

All dependencies come from the npm registry or a mirror of it. Registry configuration lives in each contributor's user-level npm config, never in the repository. `package-lock.json` is committed without registry URLs (npm's `omit-lockfile-registry-resolved` setting). Avoid dependencies that download files from elsewhere during install, such as prebuilt native binaries.

## Consequences

Installs work from any registry or mirror. Some packages are ruled out.
