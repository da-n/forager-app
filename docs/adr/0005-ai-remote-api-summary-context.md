# 0005. AI: remote API with a daily summary as context

- Date: 2026-12-22
- Status: Accepted

## Context

Tool calling and local models were considered, but add a request loop and model evaluation work. A daily summary of a year's data is about 365 rows, which fits easily in a prompt.

## Decision

Use a remote AI provider API only, with paid access, whose standard terms don't train on API data. Code computes a daily summary table, which is sent with the question. The model returns structured output: a text answer and an optional Vega-Lite spec. Raw entries and free-text notes are never sent. Every request is recorded in an audit log that can be viewed in the app.

## Consequences

One request per question; simple to build and test. The model sees only daily aggregates, so questions needing finer detail may not be answerable; tool calling is the fallback. Using the app needs an internet connection and a paid API key.
