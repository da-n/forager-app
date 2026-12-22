# Huckleberry test data

Every file here is **synthetic**: invented by hand to match the structure of a real export. Never add real exports or anything derived from them (see [ADR 0008](../../docs/adr/0008-repository-layout-and-data-hygiene.md)).

| File | Covers |
|---|---|
| `basic.csv` | Every known type; breast feeds on the left only, the right only, and both sides; sleep crossing midnight; a feed and a nappy with the same timestamp; a short sleep; a growth entry; a note with a comma and quotes; `Duration` 1 minute less than End − Start |

See [docs/data/huckleberry-csv.md](../../docs/data/huckleberry-csv.md) for the format.
