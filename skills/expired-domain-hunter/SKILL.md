---
name: expired-domain-hunter
description: Hunts expired and expiring (dropping) domains with Domainiom - turns a plain-language wish into filters, searches recently dropped and about-to-drop names by keyword, extension, length, age, score and price, judges candidates (age, history signals, how many extensions share the name, trademark risk), saves searches that email new matches daily, and watches names until they drop. Use when someone wants expired domains, dropped or deleted domains, aged domains, drop lists, backorder-style hunting, or names becoming available soon.
license: MIT
metadata:
  author: Domainiom
  version: "1.0.0"
---

# Expired domain hunter

Scopes: searching needs `account:read`; `expired_filters_from_text` needs `ai:generate` (one AI run
unless cached); saving searches and watching need `tracking:write`. The Free plan sees the first 3 pages of
results. Read the `domainiom` skill first.

## 1. Turn the wish into filters

Two ways:

- **AI:** `expired_filters_from_text` `{ text: "short .com names about coffee, at least 5 years old" }`
  returns filters ready for `search_expired_domains`. Good for fuzzy wishes.
- **By hand** (no AI run): map the wish yourself. Filter reference and recipes:
  [references/filters.md](references/filters.md).

Show the filters you will use in one line, so the person can correct them.

## 2. Search

`search_expired_domains` with the filters, `sort` (`drop` soonest, `score`, `length`, `name`, `tlds`,
`age`), `page`, `pageSize` (10–100). Start with `sort: score`, `pageSize: 50`.

Statuses:
- `expired` / `redemption` / `pending_delete`: still registered, on the way out. `pending_delete` drops in
  days; earlier stages can still be renewed by the owner.
- `available`: already dropped and free; register now (check with `check_availability` for the live
  price and `buyUrl`).
- `held`: left the zone because it is on hold, not because it is expiring; hidden by default.
- `unverified`: just left the zone; the stage is not confirmed yet.

Typical gTLD lifecycle: expiry → registrar grace (up to about 45 days) → redemption (30 days) → pending
delete (5 days) → free to register.

Results come from registry zone data, which may not be passed on in bulk: show what helps the person
choose, page by page, and do not compile, export or dump whole result sets (no CSV of all pages).

## 3. Judge candidates

For the top 10–20, add what the list does not show:

- **Age** (`minAge`, or `domain_age`) and **how many extensions share the name** (`minTlds`): older names
  and names taken in many extensions tend to be more valuable.
- **Score** is Domainiom's 1–100 estimate; say it is an estimate.
- **Readability and brand fit**, as in `domain-name-finder`.
- **Risks:** a famous brand inside the name (trademark), adult/spam-looking words, and that past use may
  have left spam or penalty history Domainiom cannot see; suggest checking the Wayback Machine before
  paying for an aged name.
- **Price after drop:** first-year and renewal (`check_availability` once available).

## 4. Act

- `available` and wanted → `check_availability` → present with `buyUrl` (disclosure line once). Speed
  matters: dropped names go fast.
- Still dropping and wanted → `add_to_watchlist` `{ domain, notify: true }`; the person hears when it
  becomes available. Be honest: Domainiom alerts, it does not backorder; popular names are often caught
  by drop-catching services within seconds.
- A search worth repeating → `save_expired_search` `{ name, filters, notify: true }`; new matches arrive by
  email daily. Check `get_account` for the saved-search limit first.
- Manage saved searches: `list_saved_searches`, `delete_saved_search` (ask first).

## Present

Table: domain, status, drops (date or "dropped N days ago"), age, score, extensions taken, price when
available, link or "watch". Then 2–3 picks with one line each on why.
