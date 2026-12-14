# Expired-domain filters

| Filter | Type | Meaning |
|---|---|---|
| `q` | text ≤60 | A word in the name; `match` decides where |
| `match` | `contains` \| `starts` \| `ends` | Where `q` must appear (default contains) |
| `exclude` | ≤10 words | Words the name must not contain |
| `exts` | ≤50 | Extensions without the dot |
| `minLength`, `maxLength` | 1–63 | Length of the name without the extension |
| `charset` | `any` \| `letters` \| `no_digits` \| `no_hyphens` \| `digits` | Allowed characters |
| `statuses` | list | `unverified`, `redemption`, `pending_delete`, `expired`, `available`, `held` |
| `droppedWithin` | 1–90 | Already dropped in the last N days |
| `within` | 0–90 | Drops in the next N days |
| `minAge` | 1–40 | Registered at least N years ago |
| `minTlds` | 1–500 | The same name is taken in at least N other extensions |
| `minScore` | 1–100 | Domainiom score |
| `maxPrice` | USD | Highest first-year price |
| `hideWatched` | bool | Hide names already on the watchlist |

## Recipes

| Wish | Filters |
|---|---|
| Short brandable .com, letters only | `exts: ["com"], maxLength: 6, charset: "letters", sort: "score"` |
| Aged names in a niche | `q: "coffee", minAge: 5, exts: ["com","net","org"], sort: "age"` |
| Free right now, dropped this week | `statuses: ["available"], droppedWithin: 7` |
| Dropping in the next 3 days | `statuses: ["pending_delete"], within: 3, sort: "drop"` |
| Names wanted elsewhere | `minTlds: 5, maxLength: 10, charset: "no_hyphens"` |
| Turkish market | `exts` with the Turkish commercial extension and `com`, `charset: "letters"`, Turkish keywords in `q` |
| Cheap to keep | add `maxPrice: 15` and check `renewUsd` before recommending |

Combine `exclude` with common spam words when the person wants clean brandables (for example `casino`,
`loan`, `xxx`, `pharma`).
