# 0006. Charts: Vega-Lite

- Date: 2026-12-22
- Status: Accepted

## Context

Charts are rendered both for the dashboard and from AI output. AI output must be validated, never executed.

## Decision

Use Vega-Lite. The AI returns Vega-Lite specs, which are validated against the official JSON Schema before rendering.

## Consequences

Declarative, schema-validated and well known to AI models. A custom theme is needed for a modern look.
