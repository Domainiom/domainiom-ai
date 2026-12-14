---
description: Import domains into the Domainiom portfolio from a list or file
argument-hint: "<domains, or a file path>"
---
Import into the portfolio: $ARGUMENTS

If this is a file path, read it. Use the `domain-portfolio` import steps: normalise, dedupe against
`list_domains`, check plan room with `get_account`, confirm if more than 10 names, then `add_domains` and
report added and skipped by reason.
