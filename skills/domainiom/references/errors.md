# Errors and what to do

A failed tool returns `isError: true` and a JSON body:

```json
{ "error": { "code": "plan_limit", "message": "…", "details": { … }, "hint": "…" } }
```

Read `code` first, then `hint`. Never retry a write blindly: check the list tool first, the write may have
succeeded partly.

| Code | Meaning | What to do |
|---|---|---|
| `scope_denied` | The person did not allow this app that permission (`details.scope`). | Say which permission is missing and why it is needed. They can disconnect the app under Settings → AI apps in Domainiom and connect it again with the permission ticked. Do not try another tool to get around it. |
| `plan_limit` | The plan is full for this (`details.limit`, `details.allowed`): domains, SSL, hosting, watchlist, alerts, saved searches or AI runs today. | Tell the person the limit and how much is used (`get_account`). Offer to free room (remove something they no longer need, only with their yes) or to upgrade under Subscription in the dashboard. For AI runs, offer the non-AI route (brainstorm yourself, then `bulk_check_availability`). |
| `rate_limited` | Too many calls in a short window (`details.retryAfterSeconds`). | Wait that long, then continue. Batch work: one `bulk_check_availability` instead of many `check_availability` calls. |
| `too_many_domains` | A bulk list is over the plan's size (`details.allowed`). | Split the list into chunks of `allowed`. |
| `add_domains` result `skipped` | Not an error: each skipped name has a `reason` (`invalid`, `duplicate`, `tracked`, `plan_limit`). | Report them grouped by reason. |
| `not_found` | The id does not exist or is not theirs. | Call the matching `list_*` tool for current ids. |
| `invalid_input`, `invalid_name`, `unknown_extensions` | The input failed validation. | Fix it as the message says (letters, digits and hyphens; extensions without the dot; an extension Domainiom knows — `search_extensions` lists them). |
| `unavailable` | A dependency is down or switched off (for example the name generator). | Say so and offer an alternative path. |
| `internal` | Something failed on Domainiom's side. | Try once more; if it fails again, tell the person and suggest contacting Domainiom support. |

An HTTP 401 from the server (not a tool error) means the sign-in expired or the app was disconnected:
the person reconnects from their AI app (for Claude Code: `/mcp` → domainiom → Authenticate).
