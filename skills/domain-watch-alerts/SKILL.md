---
name: domain-watch-alerts
description: Runs the person's Domainiom watchlist, price alerts and notification inbox - watches taken domains until they expire or free up, moves registered ones into the portfolio, creates and tunes price alerts for extension register/renew prices and new coupons, and triages notifications into a short daily briefing with next actions. Use when someone wants to be told when a domain becomes available, wants a price drop or coupon alert, asks what is new, wants a daily or weekly domain briefing, or wants to tidy their watchlist or alerts.
license: MIT
metadata:
  author: Domainiom
  version: "1.0.0"
---

# Watchlist, price alerts and notifications

Scopes: reading needs `account:read`; creating and changing needs `tracking:write`; removing needs
`delete`. Limits per plan (watchlist, price alerts) come from `get_account`. Read the `domainiom` skill
first.

## Watchlist

- **Watch:** `add_to_watchlist` `{ domain, notify: true, notes? }`. Only for taken names; for an available
  one, show it with its `buyUrl` instead. Say what the person will hear: when it starts expiring, enters
  grace or pending delete, and when it is available.
- **Review:** `list_watchlist` sorted by `expiresAt` or `status`. Statuses: `taken`, `expiring`, `grace`,
  `pending_delete`, `available`. Lead with anything `available` (check live with `check_availability`,
  link `buyUrl`) and `pending_delete` (drops within days).
- **Tune:** `update_watchlist_item` `{ id, notify, notes }`.
- **Registered it?** `move_to_portfolio` `{ id }` (needs `portfolio:write` too); renewals are then
  tracked.
- **Tidy:** suggest removing names that have been `taken` for a long time with far-off expiry and that
  the person no longer cares about; `remove_from_watchlist` only after an explicit yes.

## Price alerts

- `create_price_alert` `{ extension, kind, targetPrice?, currency? }`:
  - `register`: first-year price drops to `targetPrice` or below.
  - `renew`: renewal price drops to `targetPrice` or below.
  - `promo`: a new coupon appears for the extension (no target).
- Pick a sensible target: call `get_extension_prices` first and propose a target a little under today's
  cheapest (say 10–20% under), or the price the person names. A target above today's price would fire at
  once: say so instead of creating it.
- `list_price_alerts`, `update_price_alert` (`targetPrice`, `isActive` to pause or resume),
  `delete_price_alerts` (ask first).
- Currency: `targetPrice` is in `currency` (`USD`, `EUR`, `TRY`), defaulting to the account currency.

## Inbox and briefing

1. `list_notifications` `{ unread: true }` (up to 100).
2. Group: domains and certificates expiring, watched domains that changed, price alerts that fired, new
   expired-domain matches.
3. For each group, one line per item and the next action (renew, register with `buyUrl`, check price,
   open the match).
4. Ask before `mark_notifications_read` (all, or the ids you covered).

Briefing format and a weekly variant: [references/briefing.md](references/briefing.md).

## Examples

- "Tell me when roastly.com frees up" → `check_availability`; if taken: `add_to_watchlist` with notify;
  mention `forSale` if listed.
- ".ai fiyatı 60 doların altına düşerse haber ver" → `get_extension_prices` `ai` → if today's cheapest is
  above 60: `create_price_alert` `{ extension: "ai", kind: "register", targetPrice: 60, currency: "USD" }`;
  reply in Turkish.
- "What's new?" → inbox briefing.
