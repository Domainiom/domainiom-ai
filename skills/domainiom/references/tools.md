# Domainiom MCP tool reference

46 tools on Domainiom's MCP server. Every tool acts as the signed-in person, inside their plan's
limits and the permissions (scopes) they allowed this app on the consent screen.

- **Scope `none`**: any signed-in app can call it.
- **Writes**: changes the account. Tell the person what you are about to change.
- **Destructive**: cannot be undone. Always ask first and list exactly what will go.
- Ids come from the matching `list_*` tool. Never invent or reuse ids from an earlier conversation.
- Prices are USD unless a field says otherwise (`priceUsd`, `renewUsd`). Account-side amounts (renewal
  price, hosting price, alert targets) are in the account currency unless `currency` is given.

Lists take `page` (from 1), `pageSize` (1–200, default 50), `order` (`asc` | `desc`) and a `sort` from the
values listed. They return `{ items, total, page, pageSize }`; page through when `total` is larger than
what you have.

## Links to registrars

`check_availability`, `bulk_check_availability`, `generate_domain_names`, `get_extension_prices` and
`list_coupons` return a `buyUrl` for every place to buy (a `forSale.buyUrl` for marketplace listings). These
are Domainiom links (path `/go/<registrar>`, with the extension and the source as parameters) that
redirect to the registrar. Whenever you point the person to a registrar or a listing, link that `buyUrl`. Never write a
registrar's own URL, and never build a `/go/` link by hand: use the one the tool returned. See
`buying-links.md` for wording.

## Account

| Tool | Scope | What it does | Input |
|---|---|---|---|
| `get_account` | account:read | The person, their plan, every plan limit and how much is used (domains, SSL, hosting, watchlist, price alerts, saved searches, AI runs today), and the dashboard URL. | — |

Call `get_account` before any bulk write, so you know how much room the plan has.

## Search and naming

| Tool | Scope | What it does | Input |
|---|---|---|---|
| `check_availability` | none | Live availability of one name across extensions, with the cheapest first-year and renewal price, the registrar, a coupon code when there is one, and aftermarket listings. | `name` (a name like `kahve`, or a full domain to check that one first), `extensions?` (up to 50, no dot; omit for the popular set) |
| `bulk_check_availability` | none | Availability for a list of full domains. Up to 250 per call on Free, 500 on paid plans; 60 lists an hour. | `domains` (full domains) |
| `generate_domain_names` | ai:generate | AI name ideas for a business, each checked with prices and a short reason. Uses one AI run. | `description` (3–500 chars), `language?` (`en` \| `tr`), `style?` (`brandable` \| `descriptive` \| `compound` \| `short` \| `turkish`), `extensions?` (1–5, default com, io, ai), `minLength?`, `maxLength?`, `liked?` (≤20 names), `disliked?` (≤50 names) |

Availability `status` values: `available`, `taken`, `premium` (the registry prices the name above
standard; any registrar sells it at `priceUsd`), `for_sale` (taken, but listed on a marketplace: see
`forSale`), `unknown` (the registry could not be read; try again later). `code` is a coupon that gets the
`priceUsd` at that registrar. Rate limit: 120 checks a minute.

## Domain tools (no account needed)

All take `domain` (or `hostname` / `input`). 30 runs a minute across these tools.

| Tool | What it does | Extra input |
|---|---|---|
| `whois_lookup` | Registrar, creation and expiry dates, EPP status codes, name servers (RDAP first, WHOIS fallback). | — |
| `domain_age` | Age from the registry's creation date. | — |
| `dns_lookup` | DNS records of a host; all common types when `type` is omitted. | `type?`: `A` `AAAA` `CNAME` `MX` `NS` `TXT` `CAA` `SOA` |
| `dns_propagation` | Asks 16 public resolvers worldwide and shows whether they agree. | `type?`: `A` (default) `AAAA` `MX` `NS` `TXT` |
| `ssl_check` | The certificate a host serves: issuer, validity, days left, chain, protocols. | `hostname`, `port?` (default 443) |
| `email_auth_check` | SPF, DKIM and DMARC records, scored. | — |
| `punycode_convert` | Internationalized domain ⇄ punycode (`münchen` ⇄ `xn--mnchen-3ya`, extension unchanged). | `input` |

## Prices and registrars (no scope)

| Tool | What it does | Input |
|---|---|---|
| `search_extensions` | Extensions with the cheapest first-year and renewal price. | `query?`, `category?` (slug such as `tech`, `country`), `sort?` (`popular` `ext` `price` `renew` `registrars` `promos`), `limit?` (1–100, default 25) |
| `get_extension_prices` | Every registrar's register, renew and transfer price for one extension, cheapest first (top 25), plus working coupons (top 15). | `extension` |
| `compare_registrars` | Two registrars side by side on the extensions both sell. | `a`, `b` (registrar slugs such as `namecheap`, `porkbun`) |
| `get_registrar` | One registrar: prices, coupons, ratings. | `slug` |
| `list_coupons` | Working coupon codes, optionally for one extension or registrar. | `extension?`, `registrar?` (slug) |

Registrar slugs come from `get_extension_prices` (`registrarNames`) or `list_coupons`.

## Portfolio: domains

| Tool | Scope | What it does | Input |
|---|---|---|---|
| `list_domains` | account:read | The portfolio with registrar, expiry, status, renewal price. | `query?`, `status?` (`active` `expiring` `expired` `grace` `unknown`), `expiringWithinDays?` (0–3650), `sort?` (`name` `expiresAt` `createdAt` `renewPrice` `status` `registrar`), paging |
| `get_domain` | account:read | One domain with details and reminder settings. | `id` |
| `add_domains` | portfolio:write · writes | Adds domains; registrar and expiry are read from WHOIS/RDAP. Up to 1000 per call, within the plan's domain limit. | `names` |
| `update_domain` | portfolio:write · writes | Changes registrar, dates, auto-renew, renewal price, tags, notes or reminders. | `id`, `registrar?`, `registeredAt?`, `expiresAt?`, `autoRenew?`, `renewPrice?`, `tags?` (≤20), `notes?`, `alerts?` |
| `refresh_domain` | portfolio:write · writes | Re-reads registrar, expiry and status from WHOIS/RDAP. | `id` |
| `remove_domains` | delete · destructive | Removes domains from Domainiom (never from the registrar). | `ids` |

`alerts` (reminders) is `{ days: [60|30|15|7|3|1, …], channels: ["email"|"telegram"|"in_app", …] }`, or
`null` to go back to the account defaults. Telegram only works if the person linked it in the dashboard.
Dates are `2026-12-31` or an ISO timestamp.

## Portfolio: SSL certificates

| Tool | Scope | What it does | Input |
|---|---|---|---|
| `list_certificates` | account:read | Monitored certificates with issuer, expiry, status. | `query?`, `status?` (`valid` `expiring` `expired` `error`), `sort?` (`hostname` `validTo` `createdAt` `status`), paging |
| `add_certificate` | portfolio:write · writes | Starts monitoring the certificate a host serves. Within the SSL limit. | `hostname`, `port?`, `notes?`, `alerts?` |
| `check_certificate` | portfolio:write · writes | Reads a monitored certificate again now. | `id` |
| `remove_certificates` | delete · destructive | Stops monitoring. | `ids` |

## Portfolio: hosting and other services

| Tool | Scope | What it does | Input |
|---|---|---|---|
| `list_hosting` | account:read | Hosting, VPS, email, CDN and other services with renewal dates and prices. | `query?`, `kind?` (`hosting` `vps` `email` `cdn` `other`), `expiringWithinDays?`, `sort?` (`expiresAt` `price` `provider` `createdAt`), paging |
| `add_hosting` | portfolio:write · writes | Tracks a service's renewal. Within the hosting limit. | `provider`, `plan`, `expiresAt`, `price`, `kind?`, `startedAt?`, `currency?` (`USD` `EUR` `TRY`), `period?` (`monthly` `yearly`), `autoRenew?`, `notes?`, `alerts?` |
| `update_hosting` | portfolio:write · writes | Changes any of those fields. | `id` + any field above |
| `remove_hosting` | delete · destructive | Stops tracking services. | `ids` |

## Watchlist

| Tool | Scope | What it does | Input |
|---|---|---|---|
| `list_watchlist` | account:read | Wanted names with registration status and expiry. | `query?`, `status?` (`taken` `expiring` `grace` `pending_delete` `available`), `sort?` (`domain` `expiresAt` `createdAt` `status`), paging |
| `add_to_watchlist` | tracking:write · writes | Watches a taken domain; the person hears when it expires or frees up. Within the watchlist limit. | `domain`, `notify?`, `notes?` |
| `update_watchlist_item` | tracking:write · writes | Alerts on/off, notes. | `id`, `notify?`, `notes?` |
| `move_to_portfolio` | tracking:write + portfolio:write · writes | Moves a watched domain the person has now registered into the portfolio. | `id` |
| `remove_from_watchlist` | delete · destructive | Stops watching. | `ids` |

## Price alerts

| Tool | Scope | What it does | Input |
|---|---|---|---|
| `list_price_alerts` | account:read | Alerts with targets and the last trigger. | `extension?`, `kind?` (`register` `renew` `promo`), `sort?` (`ext` `createdAt` `triggeredAt`), paging |
| `create_price_alert` | tracking:write · writes | Alerts when an extension's first-year (`register`) or `renew` price drops to the target, or when a new coupon appears (`promo`, no target). Within the alert limit. | `extension`, `kind`, `targetPrice?`, `currency?` |
| `update_price_alert` | tracking:write · writes | Changes the target, pauses or resumes. | `id`, `targetPrice?`, `currency?`, `isActive?` |
| `delete_price_alerts` | delete · destructive | Deletes alerts. | `ids` |

## Expired and expiring domains

| Tool | Scope | What it does | Input |
|---|---|---|---|
| `search_expired_domains` | account:read | Domains that recently dropped or are about to. Free sees the first 3 pages. | filters below, `sort?` (`drop` `score` `length` `name` `tlds` `age`), `page?`, `pageSize?` (10–100, default 25) |
| `expired_filters_from_text` | ai:generate | Turns a sentence into filters for `search_expired_domains`. Uses one AI run unless cached. | `text` (3–300 chars) |
| `list_saved_searches` | account:read | Saved searches; each can email new matches daily. | — |
| `save_expired_search` | tracking:write · writes | Saves filters; with `notify`, new matches arrive daily. Within the saved-search limit. | `name`, `filters`, `notify?` |
| `delete_saved_search` | delete · destructive | Deletes a saved search. | `id` |

Expired-domain filters: `q` (word, ≤60), `match` (`contains` `starts` `ends`), `exclude` (≤10 words),
`exts` (≤50), `minLength` / `maxLength` (1–63), `charset` (`any` `letters` `no_digits` `no_hyphens`
`digits`), `statuses` (`unverified` `redemption` `pending_delete` `expired` `available` `held`),
`droppedWithin` (last N days, 1–90), `within` (drops in the next N days, 0–90), `minAge` (years, 1–40),
`minTlds` (same name taken in ≥N other extensions), `minScore` (Domainiom score 1–100), `maxPrice`
(first-year USD), `hideWatched`.

## Notifications

| Tool | Scope | What it does | Input |
|---|---|---|---|
| `list_notifications` | account:read | Recent notifications: expiring domains and certificates, watched-domain changes, price alerts, new expired-domain matches. | `unread?`, `limit?` (1–100, default 30) |
| `mark_notifications_read` | tracking:write · writes | Marks notifications read; all of them when `ids` is omitted. | `ids?` |

## Not available over MCP

Billing and plan changes, password and two-factor settings, account deletion, linking Telegram, and
anything about other people's accounts. Send the person to the dashboard (`get_account` returns its URL)
for these.
