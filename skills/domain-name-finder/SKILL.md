---
name: domain-name-finder
description: Finds an available, affordable domain name for a business, product, app or project with Domainiom - briefs the idea, generates and checks candidates live across extensions, compares first-year and renewal prices, flags trademark and readability risks, and ends with a ranked shortlist with register links. Use when someone asks for a domain or brand name, name ideas, "is X available", alternatives to a taken name, or the best extension for a name. Works in English and Turkish.
license: MIT
metadata:
  author: Domainiom
  version: "1.0.0"
---

# Domain name finder

Goal: a shortlist of 3 to 7 names the person can register today, each checked live, with first-year
price, renewal price, registrar and a register link. Read the `domainiom` skill first for the rules
(permissions, buying links, errors).

## 1. Brief (one short exchange)

If the request is thin, ask at most three questions in one message, and offer defaults so the person can
just say "go":

- What it does and for whom (one sentence).
- Language and market: English, Turkish or both; global or one country (Turkey, Germany, the UK).
- Feel: brandable (invented, like Spotify), descriptive (says what it does), compound (two words),
  short (≤6 letters), Turkish.
- Constraints: must-have word, max length, extensions they accept, budget per year.

Defaults: brandable, `com` first, then `io`, `ai`, `co`, `app` for tech, the country extension for local
businesses, length 4–12.

## 2. Generate

Two routes; mix them when it helps.

**AI route** (`generate_domain_names`, scope `ai:generate`, one daily AI run per call): pass the
`description`, `language`, `style`, up to 5 `extensions`, `minLength`/`maxLength`. Each call returns 15
names already checked with prices and a `reason`. For the next round, pass the names the person liked in
`liked` and rejected in `disliked`; the generator steers toward the liked ones. Say before the third call
that each round uses an AI run (`get_account` shows runs left today).

**Your own route** (no AI run): brainstorm 30–80 candidates yourself, using the techniques in
[references/naming-techniques.md](references/naming-techniques.md), then check them all in one
`bulk_check_availability` call (full domains; up to 250 on Free, 500 on paid). Use this when AI runs are out,
the scope is missing, or the person wants many variations of one root.

**One name across extensions:** `check_availability` with `name` and up to 50 `extensions`.

## 3. Filter

Drop or flag, and say why:

- `taken` names: drop, unless `forSale` has a reasonable `priceUsd` (show it as an aftermarket option)
  or the person loves it (offer `add_to_watchlist`, which tells them when it frees up).
- `premium` above the stated budget: drop, or show once with the price stated plainly.
- Renewal much higher than the first year (over 2× or over $40/year): keep only with a warning.
- Hard to spell or say aloud, ambiguous when heard ("for/4", "ph/f"), double letters across the join
  (`shopping-gear` → `shoppinggear`), hyphens, digits: flag.
- Obvious trademark collisions (a famous brand inside the name, or the same name in the same market):
  flag "check trademarks before you buy". You are not a lawyer; say so briefly.
- Turkish names: check that Turkish characters are dropped sensibly (`ç→c`, `ğ→g`, `ı→i`, `ö→o`, `ş→s`,
  `ü→u`) and that the result does not read as an unwanted word in English.

## 4. Compare the price of the winners

For the top names, the result already has the cheapest registrar. When the person cares about long-term
cost, call `get_extension_prices` for the extension and show the 3-year cost (first year + 2 renewals) at
the cheapest-to-register and the cheapest-to-renew registrar. Mention coupon `code`s.

## 5. Present

A ranked table (best first), then one line on why the top pick wins:

| # | Domain | First year | Renews | Registrar | Notes | |
|---|---|---|---|---|---|---|
| 1 | <domain> | $10.44 | $10.44 | Cloudflare | short, easy to say | [Register](buyUrl) |

- Link only the `buyUrl` values the tools returned, and add the one-line referral disclosure the first
  time (see `domainiom` → buying links).
- Offer next steps: another round with likes/dislikes; check the same name in more extensions; watch a
  taken favourite (`add_to_watchlist`); after they register, add it to the portfolio (`add_domains`) so
  renewals are tracked.

## Examples

- "Kahve dükkanım için isim bul, Türkiye uzantısı olsun" → Turkish, local; `generate_domain_names` with
  `language: tr`, `style: turkish`, `extensions` with the Turkish commercial extension and `com`. Registration rules for country
  extensions differ; tell the person to read the registrar's rules before paying.
- "Is roastly free as a .com? If not, what's close?" → `check_availability` `{ name: "roastly", extensions: ["com"] }`;
  if taken, check `forSale`, then variations (getroastly, roastlyhq, roastly with .co) in one bulk call.

More worked examples: [references/examples.md](references/examples.md).
