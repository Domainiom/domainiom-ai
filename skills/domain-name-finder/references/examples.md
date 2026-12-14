# Worked examples

## A SaaS name, budget-conscious

Request: "Name for an invoice tool for freelancers. Under $20 a year."

1. Brief is clear enough. Defaults: brandable, `com` first, then `io`, `app`, `co`.
2. `generate_domain_names` `{ description: "Invoicing tool for freelancers…", style: "brandable", extensions: ["com", "io", "app"], maxLength: 10 }`.
3. Keep `available` rows with `renewUsd ≤ 20`. Drop premium ones. Flag `.io` renewals above $40.
4. Person likes two names → second round with `liked: [...]`, `disliked: [...]`.
5. Present 5, ranked, with `buyUrl` links and the disclosure line.
6. Offer: watch the taken `.com` of the favourite; add the chosen one to the portfolio after purchase.

## Variations of a taken name, no AI runs

Request: "The .com of roastly is taken. Find me something close."

1. `check_availability` `{ name: "roastly", extensions: ["com"] }` → taken; check `forSale`.
2. Brainstorm: getroastly, roastlyhq, tryroastly, roastlycoffee and roastli with .com; roastly with .co and
   .app; roastery with .ly …
3. One `bulk_check_availability` with all of them.
4. Present available ones, cheapest renewal first; mention the aftermarket price of the taken .com if listed.
5. Offer `add_to_watchlist` for the taken .com.

## A local Turkish business

Request: "Ankara'da çiçekçi açıyorum, alan adı lazım."

1. Language TR, market Turkey, extensions: the Turkish commercial extension, `com`, `net`.
2. `generate_domain_names` `{ language: "tr", style: "turkish", description: "Ankara'da çiçekçi", extensions }` with those three.
3. Also brainstorm descriptive + place: ankaracicek, cicekankara, ankaracicekci … and bulk check.
4. Reply in Turkish, with the Turkish disclosure line.
