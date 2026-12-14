# Report templates

Adapt to the client: tables where markdown renders, short lines where it does not. Answer in the
person's language.

## Renewal calendar

```markdown
## Renewals, next 90 days — total ≈ $412.50

**Needs attention**
- ⚠️ <domain> — expires in 5 days (19 Dec), auto-renew off, $12.98
- ⚠️ <host> SSL — status error since 12 Dec (host not answering on 443)

| Date | Days | Item | Type | Auto-renew | Price |
|---|---|---|---|---|---|
| 19 Dec | 5 | <domain> | Domain | Off | $12.98 |
| 02 Jan | 19 | Hetzner CX22 | VPS (monthly) | On | €4.51 |
| … | | | | | |

**By month:** Dec $12.98 · Jan $210.40 · Feb $189.12
**Missing prices:** 3 domains have no renewal price; totals leave them out.
```

## Portfolio overview

```markdown
## Portfolio — 48 domains, 6 certificates, 4 services

- Status: 41 active · 4 expiring · 1 grace · 2 unknown
- Registrars: Cloudflare 18 · Porkbun 15 · Namecheap 11 · other 4
- Next 12 months renewal cost: ≈ $1,214 (domains $702, hosting $512)
- Possible saving by moving renewals: ≈ $96/year (see the renewal audit)
```

## Import result

```markdown
Added 37 domains. Skipped 5:
- already tracked (3): <domain>, <domain>, <domain>
- invalid (1): a name with a space in it
- plan limit (1): <domain> — your Free plan holds 10 domains
2 domains could not be read yet (status unknown): I can refresh them later.
```
