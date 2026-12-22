# 0002. A local web app, not a desktop or hosted app

- Date: 2026-12-22
- Status: Accepted

## Context

A desktop app (Wails and Go) was considered first, but brought packaging, code signing and multi-platform builds that add little value for a personal tool. A hosted app would mean storing a child's data on a server and adding authentication.

## Decision

Build a web app that runs on `localhost` only. It isn't hosted or packaged. Setup for other people can be technical (clone, install, configure, run).

## Consequences

Far simpler to build and run. No installers or signing. Less approachable for non-technical users, which is acceptable for now.
