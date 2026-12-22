# 0010. UI components: Mantine

- Date: 2026-12-22
- Status: Accepted (supersedes the shadcn/ui and Tailwind CSS part of [0003](0003-typescript-react-hono.md))

## Context

ADR 0003 planned shadcn/ui with Tailwind CSS. The shadcn CLI downloads component source from its own website rather than from the npm registry, which conflicts with [0009](0009-dependency-sourcing.md) (all dependencies come from npm or a mirror of it). The maintainer is new to front-end work, so a library with ready-made components and good documentation is worth more than fine-grained styling control.

## Decision

Use [Mantine](https://mantine.dev/) (`@mantine/core`, `@mantine/hooks`, and other `@mantine/*` packages as needed, such as `@mantine/dropzone` for CSV upload). Use Mantine's own styling (style props, CSS modules, `postcss-preset-mantine`) and don't use Tailwind CSS.

## Consequences

Everything is installed from npm. A broad set of components (layout shell, forms, file dropzone, tables, modals, notifications) is available without writing them. There is one styling system to learn instead of two. The look is less distinctive than hand-tuned components, and Mantine's major-version upgrades may need migration work.
