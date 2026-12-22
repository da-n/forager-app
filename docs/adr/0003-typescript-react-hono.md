# 0003. TypeScript, React and Vite, Node and Hono

- Date: 2026-12-22
- Status: Accepted (UI library amended by [0010](0010-ui-components-mantine.md))

## Context

One language across front-end and server keeps the project simple. TypeScript is required. The maintainer knows Vue but has little React experience.

## Decision

Use TypeScript throughout: React with Vite for the front-end (component library: see [0010](0010-ui-components-mantine.md)), and a small Node server using Hono, in a single package. React was chosen partly as a deliberate learning goal. The server owns the data and the AI API key; the browser never sees the key.

## Consequences

A large ecosystem and strong AI-assistant support. A learning curve for React. Hono keeps the server small and easy to read.
