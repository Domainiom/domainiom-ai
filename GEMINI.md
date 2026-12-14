# Domainiom

The `domainiom` MCP server (https://api.domainiom.com/mcp) gives you 46 tools for domain availability,
registrar prices and coupons, WHOIS/DNS/SSL/email checks, and the signed-in person's domain portfolio,
SSL certificates, hosting renewals, watchlist, price alerts, expired-domain searches and notifications.
Sign-in is OAuth in the browser; if a tool returns 401, run `/mcp auth domainiom`.

The skills bundled with this extension hold the full playbooks; load `domainiom` first, then the task
skill (`domain-name-finder`, `domain-price-compare`, `domain-portfolio`, `domain-health-check`,
`expired-domain-hunter`, `domain-watch-alerts`).

Always:
- Ask before any deletion and list exactly what goes; deletions cannot be undone.
- Use ids only from `list_*` results in this conversation.
- Show renewal prices next to first-year prices.
- Link registrars only with the `buyUrl` a tool returned (a domainiom.com/go/ link), and say once that
  these are Domainiom referral links that do not change the price.
- Answer in the person's language.
