# Checks: what they mean and how to fix them

Severity: 🔴 critical (breaks something or risks losing the domain), 🟡 warning (should fix), 🟢 fine.

## Registration (whois_lookup, domain_age)

| Finding | Severity | Fix |
|---|---|---|
| Expires in ≤30 days, auto-renew unknown/off | 🔴 | Renew at the registrar; turn on auto-renew. |
| Status `redemptionPeriod` | 🔴 | Lapsed; can usually be restored at the registrar for a restore fee. Act now. |
| Status `pendingDelete` | 🔴 | Will be released soon; it can no longer be renewed. Offer `add_to_watchlist`. |
| Status `serverHold` / `clientHold` | 🔴 | Not resolving on purpose (unpaid, verification, abuse). Contact the registrar. |
| No `clientTransferProhibited` | 🟡 | Turn on the registrar lock. |
| Name servers differ from what the person expects | 🟡 | Update them at the registrar; propagation can take hours. |

EPP status meanings: `ok` (no restrictions), `client*Prohibited` (registrar locks), `server*Prohibited`
(registry locks), `autoRenewPeriod`, `renewPeriod`, `addPeriod`, `transferPeriod`, `pendingTransfer`.

## DNS (dns_lookup, dns_propagation)

| Finding | Severity | Fix |
|---|---|---|
| No A/AAAA/CNAME on apex or www while a site is expected | 🔴 | Add the record the host gives. |
| CNAME at the apex | 🔴 | Use A/AAAA, or the DNS host's ALIAS/flattening. |
| MX points to a CNAME | 🟡 | Point MX to a hostname with A/AAAA. |
| CNAME to a service that no longer exists (e.g. an unclaimed cloud bucket or app) | 🔴 | Remove it: subdomain takeover risk. |
| Resolvers disagree hours after a change | 🟡 | Old TTL or wrong name servers; check NS at the registrar. Some disagreement in the first minutes is normal. |
| No CAA | 🟢/🟡 | Optional: a CAA `issue` record naming the CA in use limits who can issue certificates. |

## SSL (ssl_check)

| Finding | Severity | Fix |
|---|---|---|
| Expired | 🔴 | Renew/reissue; check the automation (certbot, host panel). |
| Expires in <14 days | 🔴 (auto-renew unknown) / 🟡 | Make sure auto-renewal runs on the server or host. |
| Hostname mismatch | 🔴 | Reissue including the right names (apex and www). |
| Incomplete chain | 🟡 | Serve the full chain (fullchain.pem). Some clients will fail. |
| TLS 1.0/1.1 enabled | 🟡 | Disable; keep TLS 1.2 and 1.3. |
| Self-signed | 🔴 for public sites | Use a public CA. |

## Email (email_auth_check, dns_lookup TXT/MX)

| Finding | Severity | Fix |
|---|---|---|
| No SPF | 🔴 | TXT on apex: `v=spf1 include:<provider> ~all` (provider's include from their docs). |
| Two or more SPF records | 🔴 | Merge into one; multiple SPF records fail. |
| SPF over 10 DNS lookups | 🔴 | Remove unused includes or flatten. |
| SPF `+all` | 🔴 | Never; use `~all` or `-all`. |
| No DMARC | 🔴 | TXT `_dmarc`: start with `p=none` and a `rua` address for reports, move to `quarantine`, then `reject`. |
| DMARC `p=none` for months | 🟡 | Tighten once reports look clean. |
| DKIM not found | 🟡 | Needs the provider's selector; if unknown, say it could not be verified. |
| Domain sends no email | — | Protect it: `v=spf1 -all` and `v=DMARC1; p=reject`. |

Google and Yahoo require SPF or DKIM, plus DMARC, for bulk senders; missing DMARC is a common reason for
spam placement.
