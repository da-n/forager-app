# AI prototype (M2)

A throwaway script that tests whether an AI provider can reliably answer the evaluation questions from the daily summary table.

Planned flow: daily summary (CSV/TSV) + question → provider API → text answer plus an optional Vega-Lite chart spec, validated against its JSON Schema. Every payload sent is logged.

- Read the API key from `.env`. Never commit it.
- Write results from real data to `local-data/`, which is git-ignored.

Go/no-go criteria are in the project plan (M2).
