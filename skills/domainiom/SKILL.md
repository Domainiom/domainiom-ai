---
name: domainiom
description: Core guide to the Domainiom MCP server (domain availability, registrar prices, coupons, WHOIS/DNS/SSL tools, and the person's domain portfolio, SSL certificates, hosting renewals, watchlist, price alerts, expired-domain searches and notifications). Use whenever a Domainiom tool is about to be called, when the person mentions Domainiom, or asks about domains, registrars, renewals or domain prices and Domainiom tools are connected. Covers permissions, plan limits, ids, errors, safety rules and how to link to registrars.
license: MIT
metadata:
  author: Domainiom
  version: "1.0.0"
---

# Domainiom

Domainiom compares domain prices across 140+ registrars, checks availability live, and keeps track of
the domains, SSL certificates and hosting a person owns. Its MCP server
gives you 46 tools that act as the signed-in person, inside their
plan's limits and the permissions they granted this app.

The task skills build on this one:

| Task | Skill |
|---|---|
| Find a name for a business or project | `domain-name-finder` |
| Where is it cheapest to register, renew or transfer | `domain-price-compare` |
| Import, clean up and audit the portfolio; renewal plan and costs | `domain-portfolio` |
| DNS, SSL, email and WHOIS health of a domain | `domain-health-check` |
| Hunt expired and expiring domains | `expired-domain-hunter` |
| Watchlist, price alerts and the notification inbox | `domain-watch-alerts` |

## Before the first call

1. **Is the server connected?** If no Domainiom tools are available, help the person connect
   Domainiom in their AI app and sign in to Domainiom in the browser; there is nothing to copy or paste.
   Domainiom's MCP page has the steps for each app. In Claude Code: `/mcp` → domainiom → Authenticate.
2. **For account work, call `get_account` once.** It returns the plan, every limit and the current
   usage. Use it to plan bulk work and to explain limits before hitting them. Search, prices and the
   domain tools need no account permission.

## Permissions (scopes)

The person ticks these on Domainiom's consent screen. A tool without its scope fails with
`scope_denied`; nothing else is affected.

| Scope | Allows |
|---|---|
| (none) | Availability, bulk checks, prices, coupons, registrars, WHOIS, DNS, SSL, email and punycode tools |
| `account:read` | Reading the account, portfolio, certificates, hosting, watchlist, alerts, saved searches, notifications, expired-domain search |
| `portfolio:write` | Adding and changing domains, certificates and hosting |
| `tracking:write` | Watchlist, price alerts, saved searches, marking notifications read |
| `ai:generate` | AI name ideas and AI expired-domain filters (each uses one of the plan's daily AI runs) |
| `delete` | Removing anything. Never granted by default. |

When a scope is missing, say which one and why, and tell the person how to add it (Settings → AI apps in
Domainiom, disconnect, connect again and tick it). Do not look for a way around it.

## Rules that always apply

- **Ask before every deletion.** List exactly what will be removed (names, not ids) and wait for a clear
  yes. Deletions cannot be undone. Removing a domain from Domainiom never touches the registrar.
- **Confirm bulk writes.** Before adding or changing more than a handful of items, show the list and the
  plan room left (`get_account`), then proceed.
- **Ids come from `list_*` tools in this conversation.** Never guess ids or reuse them from memory.
- **Prices:** search and catalog prices are USD (`priceUsd`, `renewUsd`). Portfolio amounts are in the
  account currency unless a `currency` field says otherwise. Always show the renewal price next to a
  first-year price; cheap first years often renew high.
- **Linking to registrars:** use the `buyUrl` the tool returned, a Domainiom `/go/` link. Never write a
  registrar's own URL or build links yourself. Disclose once that these are Domainiom referral links that
  do not change the price. Details: [references/buying-links.md](references/buying-links.md).
- **Be economical.** One `bulk_check_availability` beats twenty `check_availability` calls. AI tools use
  the person's daily AI runs: say so before using several.
- **Stay in Domainiom's lane.** Billing, plan changes, password, two-factor, account deletion and Telegram
  linking are dashboard-only; point the person to the `dashboard` URL from `get_account`.
- **Speak the person's language.** Tool output is English; answer in the language the person uses.
- **Write full domains in answers.** The examples in these skills write a domain as `<domain>`, or as a
  name plus its extensions (roastly with .com and .co), but the person always sees full domains.

## Reading results

- Availability: `available` (link `buyUrl`), `premium` (registry premium price, often hundreds of dollars:
  say it clearly), `for_sale` (on a marketplace: `forSale.priceUsd`, `forSale.buyUrl`; `type` tells buy-now
  from make-offer), `taken`, `unknown` (could not read the registry; retry later).
- Lists return `{ items, total, page, pageSize }`. Page through when the answer needs everything.
- Dates are ISO. Count days from today and say them ("expires in 12 days, on 26 December").

## When something fails

Tool errors carry `code`, `message`, `details` and a `hint`. The common ones: `scope_denied`, `plan_limit`,
`rate_limited` (wait `details.retryAfterSeconds`), `not_found` (re-list), `invalid_input`. Full table:
[references/errors.md](references/errors.md).

## Reference

- Every tool, its input, scope and limits: [references/tools.md](references/tools.md)
- Errors and recovery: [references/errors.md](references/errors.md)
- Linking to registrars: [references/buying-links.md](references/buying-links.md)
