# 0004. In-memory storage

- Date: 2026-12-22
- Status: Accepted

## Context

An export is small (tens of thousands of rows). Native database drivers can download prebuilt binaries during install, which complicates installing through a private registry.

## Decision

Parse the CSV when it's loaded and keep the data in memory. Nothing is persisted.

## Consequences

No database or native modules. The export must be loaded again after a restart, either by uploading it or from a path set in the environment file. Persistence can be added later if needed.
