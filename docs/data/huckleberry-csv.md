# Huckleberry CSV export format

Huckleberry doesn't document its export format, and it may change without notice. This page records what has been observed in real exports. All examples are synthetic.

Status: **draft**, based on a sample of breast feeds, sleep, nappies and growth. Feed methods other than breast and other entry types haven't been seen yet (see [Unknowns](#unknowns)).

## File

- CSV with a header row. Every non-empty field is double-quoted; empty fields are bare (`,,`).
- Rows are in **reverse chronological order** (newest first). Don't rely on this: sort after parsing.
- One row per entry. 9 columns:

```
"Type","Start","End","Duration","Start Condition","Start Location","End Condition","Notes","Logged By"
```

- **Columns are overloaded**: their meaning depends on `Type` (see below). Parse each type with its own mapping.

## Common fields

| Column | Format | Notes |
|---|---|---|
| `Type` | `Sleep`, `Feed`, `Diaper`, `Growth`, … | Unknown types should be kept and reported, not rejected. |
| `Start` | `YYYY-MM-DD HH:mm` | Local wall-clock time. No time zone, no seconds. |
| `End` | `YYYY-MM-DD HH:mm` or empty | Only for entries with a duration. May fall on the next day. |
| `Notes` | free text or empty | May contain commas, quotes and possibly newlines (standard CSV quoting). Never sent to the AI. |
| `Logged By` | caregiver name | Personal data. Never sent to the AI. |

### Durations

`Duration` is `HH:MM`. It is often **1 minute less** than `End − Start`, because the app seems to store seconds and cut start, end and duration down to whole minutes (e.g. a feed from `07:30` to `07:52` with a `Duration` of `00:21`). Use `Duration` for totals and `Start`/`End` for timelines.

## By type

### Sleep

| Column | Meaning | Example |
|---|---|---|
| `Start`, `End`, `Duration` | Sleep period | `23:15` → `03:40`, `04:24` |

All other columns were empty in the sample. Huckleberry can record sleep location and start/end conditions; these may appear in `Start Condition`, `Start Location` and `End Condition` (unconfirmed).

### Feed (breast)

| Column | Meaning | Example |
|---|---|---|
| `Start`, `End`, `Duration` | Feed period | `00:21` |
| `Start Condition` | Minutes on the **right** side, suffix `R` | `00:12R` |
| `Start Location` | Feed method | `Breast` |
| `End Condition` | Minutes on the **left** side, suffix `L` | `00:09L` |

Either side may be empty. Left + right may be a minute less than `Duration` (rounding).

### Diaper (nappy)

| Column | Meaning | Example |
|---|---|---|
| `Start` | Time of change | |
| `Duration` | **Colour** (not a duration) | `green`, `yellow`, or empty |
| `Start Condition` | Consistency | `Runny`, or empty |
| `End Condition` | Contents and sizes | `Pee:large`, `Poo:medium`, `Both, pee:small poo:medium` |

Contents grammar (case-insensitive: the sample has both `Pee:` and `pee:`):

```
contents := pee | poo | "Both, " pee " " poo
pee      := "pee:" size
poo      := "poo:" size
size     := "small" | "medium" | "large"
```

### Growth

| Column | Meaning | Example |
|---|---|---|
| `Start` | Time of measurement | |
| `Start Condition` | Weight with unit | `5.4kg` |

Length and head circumference (and imperial units) are unconfirmed.

## Unknowns

- Feed methods other than `Breast` (bottle, formula, expressed milk, solids) and how amounts and units appear.
- Other types: pumping, medicine, temperature, activities, potty, milestones.
- Sleep location and conditions.
- Diaper "dry", full list of colours and consistencies.
- Growth length and head circumference; imperial units.
- Multi-line notes.
- Multiple children: whether the export is per child and how the child is identified.
- File encoding (UTF-8 BOM?) and line endings.
- Behaviour across DST changes and time zone travel.
- Whether `Duration` can exceed `99:59`.
