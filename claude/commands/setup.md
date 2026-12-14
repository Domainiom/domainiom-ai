---
description: Check the Domainiom connection, sign-in and permissions
---
Check that Domainiom is ready:

1. If no Domainiom tools are available, explain: run `/mcp`, pick `plugin:domainiom:domainiom`, choose
   Authenticate, and sign in to Domainiom in the browser (create a free account there if needed).
2. Otherwise call `get_account` and report the plan, usage against each limit and AI runs left today.
3. If it fails with `scope_denied`, say which permission is missing and how to add it (Settings → AI apps
   in Domainiom, disconnect, then authenticate again and tick it).
4. End with three things to try, for example `/domainiom:ideas`, `/domainiom:renewals`, `/domainiom:audit`.
