---
name: domain-portfolio
description: Manages a person's domains, SSL certificates and hosting renewals in Domainiom - imports domain lists, fills registrar and expiry from WHOIS, builds a renewal calendar and yearly cost forecast across domains, certificates and services, finds expired or unknown entries, sets reminders, tags and notes, and cleans up with confirmation. Use when someone wants to add or import domains, asks what expires soon, how much renewals will cost, wants a portfolio report or cleanup, or wants to track an SSL certificate or hosting plan.
license: MIT
metadata:
  author: Domainiom
  version: "1.0.0"
---

# Domain portfolio

Scopes: reading needs `account:read`; adding and changing needs `portfolio:write`; removing needs
`delete`. Read the `domainiom` skill first. Call `get_account` before bulk work to know the room left
(Free: 10 domains, 3 certificates, 3 hosting services; paid plans more; always read the live numbers).

## Import domains

1. Collect names from whatever the person gives: a pasted list, a CSV, a registrar export, a sentence.
   Normalise: lowercase, strip the scheme, the www prefix, paths and spaces; dedupe; convert IDNs with
   `punycode_convert` only if the input has non-ASCII letters.
2. Compare with `list_domains` (all pages) so you only add new ones; with `get_account` so you know how
   many fit.
3. If it does not all fit, say how many fit and ask which to add first.
4. `add_domains` `{ names }` (up to 1000 per call). Registrar and expiry are read from WHOIS/RDAP.
5. Report: added, and `skipped` grouped by `reason` (`invalid`, `duplicate`, `tracked`, `plan_limit`).
   Entries with `status: unknown` could not be read; offer `refresh_domain` later or set dates by hand
   with `update_domain`.

## Renewal calendar and cost forecast

1. `list_domains` with `expiringWithinDays` (default 90; 365 for a yearly forecast), sorted by
   `expiresAt`. Same for `list_certificates` (sort `validTo`) and `list_hosting`
   (`expiringWithinDays`).
2. One merged timeline, soonest first: date, days left, item, type, auto-renew, renewal price.
3. Totals by month and for the period, in the account currency. Monthly hosting counts each month.
   Items with no price: list them and suggest filling `renewPrice` / `price`.
4. Flag: expiring in ≤7 days without auto-renew; `grace` and `expired` status (renew now or decide to let
   go); certificates with status `error` (host not reachable or misconfigured).
5. Offer: cheaper renewals (the `domain-price-compare` renewal audit), reminders, tags.

Report layout: [references/report-templates.md](references/report-templates.md).

## Keep it tidy

- `update_domain`: `tags` (≤20, e.g. client names or projects), `notes`, `autoRenew`, `renewPrice`,
  corrected `registrar` or dates, and `alerts` (reminders: `days` from 60, 30, 15, 7, 3, 1 and
  `channels` `email`, `telegram`, `in_app`; `null` = account defaults).
- `refresh_domain` after a renewal or transfer, so expiry and registrar are current.
- Certificates: `add_certificate` `{ hostname }` for each site; `check_certificate` after a renewal.
  Offer to add certificates for every portfolio domain that serves a website (check with `ssl_check`
  first; skip hosts with no certificate).
- Hosting: `add_hosting` needs `provider`, `plan`, `expiresAt`, `price`; add `period` (`monthly` |
  `yearly`), `currency`, `kind` (`hosting`, `vps`, `email`, `cdn`, `other`), `autoRenew`.

## Cleanup (destructive)

Candidates: expired domains the person let go, duplicates, test entries, certificates for hosts that no
longer exist. Show the exact list (names) and why each is there, get an explicit yes, then call
`remove_domains` / `remove_certificates` / `remove_hosting` with the ids from the lists you just read.
Removing from Domainiom never cancels anything at the registrar or host.

## Examples

- "Bu listeyi ekle: …" → normalise, dedupe against `list_domains`, check room, `add_domains`, report in
  Turkish.
- "What renews in the next 3 months and what will it cost?" → renewal calendar with totals.
- "Tag all my Turkish domains as 'tr-clients'" → `list_domains` with the extension as `query` → confirm count →
  `update_domain` each with merged tags (keep existing tags).
