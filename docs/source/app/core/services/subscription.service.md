# SubscriptionService

[Documentation index](../../../README.md)

- **Kind**: service
- **Source**: [`src/app/core/services/subscription.service.ts`](../../../../../src/app/core/services/subscription.service.ts) (130 lines)

## Purpose

Plans, subscription quota, wallet, and admin billing store. Signals: `plans`, `mySubscription`, `adminUsage`, `myWallet`, `adminWallets`. Methods map to `/subscriptions` endpoints for loading plans, my subscription, upgrade, recharge, admin usage report, admin user recharge, my wallet, wallet charge, admin wallets, and admin wallet adjust.

## Notes

- Load methods subscribe with only `next` handlers; errors rely on the interceptor snackbar.
- `chargeWallet(amountToman)` calls `POST /subscriptions/wallet/charge` but no UI button invokes it (and the backend returns 403 unless non-prod and `ALLOW_MANUAL_WALLET_CHARGE=true`).
- Used by sidebar (subscription), login/register (prefetch), plans page, and AssistantService (reload subscription after stream).

## Structure

**Interface `PlanDto`**

| Field | Type | Optional |
|---|---|---|
| `id` | `string` | no |
| `code` | `'starter' \| 'pro' \| 'enterprise'` | no |
| `name` | `string` | no |
| `priceToman` | `number` | no |
| `monthlyTokenLimit` | `number` | no |
| `monthlyImageLimit` | `number` | no |
| `maxProducts` | `number` | no |
| `maxWarehouses` | `number` | no |
| `features` | `{ ocr: boolean; contentStudio: boolean; analytics: boolean; accounting: boolean; }` | no |

**Interface `MySubscriptionDto`**

| Field | Type | Optional |
|---|---|---|
| `id` | `string` | no |
| `plan` | `PlanDto` | no |
| `tokensUsed` | `number` | no |
| `imagesUsed` | `number` | no |
| `bonusTokens` | `number` | no |
| `totalLimit` | `number` | no |
| `remainingTokens` | `number` | no |
| `usagePercent` | `number` | no |
| `needsRecharge` | `boolean` | no |

**Interface `AdminUserUsageDto`**

| Field | Type | Optional |
|---|---|---|
| `userId` | `string` | no |
| `fullName` | `string` | no |
| `email` | `string` | no |
| `role` | `string` | no |
| `planName` | `string` | no |
| `tokensUsed` | `number` | no |
| `tokenLimit` | `number` | no |
| `imagesUsed` | `number` | no |

**Interface `WalletTransactionDto`**

| Field | Type | Optional |
|---|---|---|
| `id` | `string` | no |
| `type` | `'charge' \| 'plan_purchase' \| 'token_recharge' \| 'admin_adjust'` | no |
| `amountToman` | `number` | no |
| `description` | `string` | no |
| `createdAt` | `string` | no |

**Interface `MyWalletResponse`**

| Field | Type | Optional |
|---|---|---|
| `wallet` | `{ id: string; userId: string; balanceToman: number }` | no |
| `transactions` | `WalletTransactionDto[]` | no |

**Interface `AdminWalletDto`**

| Field | Type | Optional |
|---|---|---|
| `userId` | `string` | no |
| `fullName` | `string` | no |
| `email` | `string` | no |
| `role` | `string` | no |
| `balanceToman` | `number` | no |

## Class `SubscriptionService`

Source line 66 in `src/app/core/services/subscription.service.ts` (130 lines in file).

**Decorators**: `@Injectable({ providedIn: 'root' })`

**Injected dependencies** (via `inject()`):

- `http: inject(HttpClient)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `http` | `` |  | `inject(HttpClient)` |
| `api` | `` |  | `'${environment.apiUrl}/subscriptions'` |
| `plans` | `` |  | `signal<PlanDto[]>([])` |
| `mySubscription` | `` |  | `signal<MySubscriptionDto \| null>(null)` |
| `adminUsage` | `` |  | `signal<AdminUserUsageDto[]>([])` |
| `myWallet` | `` |  | `signal<MyWalletResponse \| null>(null)` |
| `adminWallets` | `` |  | `signal<AdminWalletDto[]>([])` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `loadPlans` | `(): void` | no | public |  | 77 |
| `loadMySubscription` | `(): void` | no | public |  | 83 |
| `upgradePlan` | `(planCode: 'starter' \| 'pro' \| 'enterprise')` | no | public |  | 89 |
| `rechargeTokens` | `(tokens: number)` | no | public |  | 93 |
| `loadAdminUsage` | `(): void` | no | public |  | 97 |
| `adminRechargeUser` | `(userId: string, tokens: number)` | no | public |  | 103 |
| `loadMyWallet` | `(): void` | no | public |  | 107 |
| `chargeWallet` | `(amountToman: number)` | no | public |  | 113 |
| `loadAdminWallets` | `(): void` | no | public |  | 117 |
| `adminAdjustWallet` | `(userId: string, amountToman: number, description?: string)` | no | public |  | 123 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
