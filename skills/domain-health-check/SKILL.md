---
name: domain-health-check
description: Audits a domain's technical health with Domainiom's tools - WHOIS/RDAP registration and lock status, expiry, name servers, DNS records, global DNS propagation, SSL certificate validity and chain, and SPF/DKIM/DMARC email authentication - then explains problems in plain words with concrete fixes. Use when someone asks why a site or email is not working, to check DNS after a change, whether SSL is valid, if email will land in spam, who owns or when a domain expires, or for a full domain audit. No account permission needed.
license: MIT
metadata:
  author: Domainiom
  version: "1.0.0"
---

# Domain health check

These tools need no scope, only a signed-in app. They share a limit of 30 runs a minute: for a full audit
of one domain that is plenty; for many domains, pace yourself. Read the `domainiom` skill first.

## Choose the depth

| Question | Tools |
|---|---|
| "Who owns it / when does it expire?" | `whois_lookup` (+ `domain_age`) |
| "I changed DNS, is it live?" | `dns_propagation` for the changed type, then `dns_lookup` |
| "Is my SSL OK?" | `ssl_check` `{ hostname }` (also the www host if the site uses it) |
| "My emails go to spam" | `email_auth_check`, then `dns_lookup` `MX` and `TXT` |
| "Full audit" | all of the below, in this order |

## Full audit order

1. `whois_lookup` — registrar, created, expires, EPP statuses, name servers.
2. `dns_lookup` (no type: all common types) on the apex; `dns_lookup` `CNAME`/`A` on `www`.
3. `ssl_check` on the apex and `www` (skip hosts with no A/AAAA/CNAME).
4. `email_auth_check` on the apex (skip when there is no MX and the person does not send email from it;
   still recommend a "null" SPF and DMARC reject for parked domains).
5. `dns_propagation` only when records were changed recently or answers look inconsistent.

## Interpret

What each finding means, its severity and the fix: [references/checks.md](references/checks.md). Key ones:

- **Expiry ≤30 days** without auto-renew → critical: renew. Offer to track it (`add_domains`) so reminders
  come.
- **`clientTransferProhibited` missing** → the domain can be transferred away more easily; turn on the
  registrar lock. `redemptionPeriod` / `pendingDelete` → the domain lapsed; act now.
- **SSL** expired, expiring in <14 days, name mismatch, incomplete chain, TLS 1.0/1.1 enabled.
- **Email:** no SPF, more than one SPF record, SPF over 10 DNS lookups, `+all`; no DMARC or `p=none` only;
  no DKIM found (DKIM needs the selector; say when it could not be checked rather than calling it missing).
- **DNS:** apex CNAME, MX pointing to a CNAME, dangling CNAME to a deprovisioned service (takeover risk),
  no CAA (optional hardening), resolvers disagreeing long after a change (old TTL or a wrong name server).

## Report

Start with a one-line verdict, then findings by severity (critical, warning, good), each with the fix in
one or two lines and the exact record to add when there is one:

```markdown
**example.com: 2 problems, 1 warning**

🔴 DMARC missing — add a TXT record on `_dmarc` = `v=DMARC1; p=quarantine`, plus a `rua` tag for reports
🔴 SSL for the www host expires in 6 days (Let's Encrypt) — check the auto-renewal on the server
🟡 No registrar lock — turn on "transfer lock" at the registrar
🟢 SPF valid (3 lookups) · MX ok · expires 2027-08-04
```

Offer follow-ups: monitor the certificate (`add_certificate`), track the domain (`add_domains`), re-check
propagation in a few minutes.

## Many domains

For a portfolio-wide audit, take names from `list_domains`, run the cheap checks first (`whois_lookup`,
`ssl_check`), keep within 30 runs a minute, and summarise as a table with one row per domain and the worst
finding per column.
