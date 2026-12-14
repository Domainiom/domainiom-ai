# Cost math

Let R1 = first-year register price, Rn = renewal price, T = transfer price (usually includes one year),
N = years the person plans to keep the name.

| Scenario | Cost over N years |
|---|---|
| Stay at one registrar | R1 + (N − 1) × Rn |
| Register at A, transfer to B after year 1 | R1(A) + T(B) + (N − 2) × Rn(B) |
| Already own it, renew where it is | N × Rn(current) |
| Already own it, transfer now | T(B) + (N − 1) × Rn(B) |

A transfer is worth it when the saving beats the hassle; say the yearly saving, not just the total.

## With a coupon

- `kind: percent`: price × (1 − amount / 100) for the kinds in `appliesTo`.
- `kind: fixed`: price − amount (USD) for the kinds in `appliesTo`.
- `get_extension_prices` coupons and `list_coupons` already include `prices[]` with `list`, `price` and
  `saving` per kind: prefer those numbers over your own arithmetic.
- `check_availability`'s `priceUsd` already assumes the `code` it returns.

## Edge cases

- **Transfer locks:** for a period after registration or a previous transfer (commonly 60 days for gTLDs
  under ICANN's transfer policy; check the current rule) a domain cannot be moved. Do not recommend
  "register then transfer" as an immediate step.
- **Expiring soon:** transferring within about 15 days of expiry is risky; renew first, transfer later.
- **Premium renewals:** some premium names renew at the premium price every year.
- **Country extensions** can have registrar-specific rules or multi-year minimums; when the person is
  about to buy, tell them to check the registrar's terms.
- **Currency:** catalog prices are USD. When the person's account currency is EUR or TRY (see
  `get_account`), say the prices are USD and that the registrar may charge in another currency.
