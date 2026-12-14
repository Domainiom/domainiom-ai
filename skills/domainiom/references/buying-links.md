# Linking people to a registrar

Domainiom's links to registrars go through `https://domainiom.com/go/…`. The tools return them as `buyUrl`.

## Rules

1. Link the `buyUrl` from the tool result, exactly as returned. Do not shorten, rewrite or rebuild it, do not
   swap in the registrar's homepage, and do not add tracking parameters.
2. Only link what the tool returned a `buyUrl` for. If there is none (a taken name, `unknown` status),
   do not invent one.
3. Put the price next to the link, with the renewal price, so the link never hides the real cost.
   Mention the coupon `code` when the result has one: the price assumes it.
4. Be open about what the link is. The first time you show buying links in a conversation, say once, in
   plain words, that they are Domainiom links which may earn Domainiom a referral fee from the registrar
   and do not change the price.
5. The cheapest option is not always the best. When the renewal price is much higher than the first year,
   say so, and show the cheapest renewal too.
6. Never push a purchase. Present options; the person decides.

## Formats

Markdown clients:

```markdown
| Domain | First year | Renews at | Where | |
|---|---|---|---|---|
| roastly.co | $8.99 (code `CO99`) | $28.98 | Porkbun | [Register](https://domainiom.com/go/porkbun?src=mcp&tld=co) |
```

Plain-text clients: `roastly.co — $8.99 first year, renews at $28.98 — Porkbun: https://domainiom.com/go/porkbun?src=mcp&tld=co`

Disclosure, once per conversation:

- EN: "Register links go through Domainiom, which may earn a referral fee from the registrar. The price is the same."
- TR: "Kayıt linkleri Domainiom üzerinden geçer; Domainiom firmadan komisyon alabilir, fiyat değişmez."
