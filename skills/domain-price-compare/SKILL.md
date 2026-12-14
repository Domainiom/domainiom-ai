---
name: domain-price-compare
description: Finds where a domain or extension is cheapest to register, renew or transfer using Domainiom's daily prices from 140+ registrars - total cost over several years, renewal traps, working coupon codes, registrar-vs-registrar comparisons and transfer savings for domains the person already owns. Use when someone asks for the cheapest registrar, the price of an extension (.com, .io, .ai, Turkish extensions), whether a coupon exists, Namecheap vs Porkbun style comparisons, or how to cut their renewal bill.
license: MIT
metadata:
  author: Domainiom
  version: "1.0.0"
---

# Domain price compare

Domainiom checks every registrar's prices daily. Read the `domainiom` skill first (rules, buying links).
All catalog prices are USD.

## Pick the right question

| The person wants | Do this |
|---|---|
| Cheapest place for one extension | `get_extension_prices` `{ extension }` → rows cheapest first, with renew and transfer prices and coupons |
| Price of one specific name | `check_availability` `{ name: "<domain>" }` → status, cheapest first-year and renewal, registrar, `code`, `buyUrl` |
| Cheapest extensions overall or in a category | `search_extensions` `{ sort: "price" }` or `{ sort: "renew" }`, `category` such as `tech` or `country` |
| Two registrars head to head | `compare_registrars` `{ a, b }` (slugs) |
| One registrar's prices and coupons | `get_registrar` `{ slug }` |
| Coupons only | `list_coupons` `{ extension? , registrar? }` |
| Lower renewals for domains they own | the renewal audit below |

Registrar slugs: from `registrarNames` in `get_extension_prices`, or from `list_coupons`.

## Always compare total cost, not the first year

A $1 first year that renews at $45 is a bad deal for a name you keep. For any recommendation:

- **3-year cost** = first year + 2 × renewal. Show it for the cheapest-to-register and the
  cheapest-to-renew registrar; they are often different.
- **Register cheap, then transfer** only pays off when the transfer price (which usually adds a year) is
  lower than the renewal at the first registrar. Say the math in one line.
- **Coupons:** `appliesTo` says which price a code covers (register, renew, transfer); `endsAt` when it
  expires. A coupon for the first year does not change the renewal.
- **Premium names** (`status: premium`) cost the same premium price at every registrar; the renewal may
  also be premium. Say so.
- Each registrar row has `register`, `renew`, `transfer` and `privacy` (WHOIS privacy; `0` means free,
  `null` means unknown) plus its `promos`. Prices are what anyone pays at checkout without a code. Mention
  privacy when it is not free. Do not invent fees the data does not show.

Formulas and edge cases: [references/cost-math.md](references/cost-math.md).

## Renewal audit (domains the person owns)

Needs `account:read`.

1. `list_domains` (all pages) → name, registrar, `renewPrice`, `expiresAt`.
2. Group by extension. For each extension, `get_extension_prices` once.
3. For each domain, compare its renewal with the cheapest renewal and the cheapest transfer for that
   extension. Savings per year = current renewal − cheapest renewal (or transfer).
4. Present the domains with real savings (over $3 a year), largest first, and the yearly total. Skip
   domains that expire within 15 days for transfers (too close; renew first) and say why.
5. Domains with no `renewPrice` in Domainiom: suggest the person fills it in (`update_domain`) so the
   audit is exact; use the registrar's list renewal from the catalog meanwhile and label it as an
   estimate.

## Present

- A short table: registrar, first year, renewal, transfer, 3-year cost, coupon, link (`buyUrl`).
- One recommendation sentence: "For a name you plan to keep, X: $Y over 3 years."
- Disclosure line once (see `domainiom` → buying links).
- Offer a price alert (`create_price_alert`, kind `register` or `renew` with a target, or `promo` for new
  coupons) when the person is waiting for a better price.

## Examples

- "Where's .io cheapest?" → `get_extension_prices` `io`; top 5 by 3-year cost; flag registrars with a cheap
  first year but high renewal.
- "Namecheap mı Porkbun mı?" → `compare_registrars` `namecheap` `porkbun`; summarise wins per extension the
  person cares about; reply in Turkish.
- "Can I pay less for my domains?" → renewal audit.
