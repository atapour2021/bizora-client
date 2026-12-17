# PlansPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/plans/plans.page.ts`](../../../../../src/app/features/plans/plans.page.ts) (263 lines)

## Purpose

Route `/plans`. Shows quota banner, wallet card, plan cards grid, and admin-only tabs for user wallets and usage. Loads plans, my subscription, my wallet on init; admins also load admin usage and admin wallets.

## Notes

- Quota banner buttons "+۵۰,۰۰۰ توکن" and "+۲۰۰,۰۰۰ توکن" call `POST /subscriptions/recharge {tokens}`; non-admin users pay `tokens` Toman from wallet, so a zero-balance wallet rejects with 400.
- Wallet card shows balance and tells the user charging is done by the admin. `chargeWallet()` exists in the page and service but nothing calls it.
- Plan upgrade calls `POST /subscriptions/upgrade {planCode}`; the button is disabled for the current plan. No wallet-balance warning or confirmation.
- Admin wallets tab uses fixed buttons +500,000 / −100,000 Toman (`POST /subscriptions/admin/wallets/:userId/adjust`); admin usage tab uses fixed "+۵۰,۰۰۰ توکن" (`POST /subscriptions/admin/recharge/:userId`). Lists reload after each action.
- Admin visibility is based on `currentUser().role === "admin"`. No plan editing UI despite `PATCH /subscriptions/plans/:id`.
- Load methods have no local error handling; the interceptor snackbar covers failures.

## Structure

## Class `PlansPage`

Source line 16 in `src/app/features/plans/plans.page.ts` (263 lines in file).

**Decorators**: 

**Inheritance**: `implements OnInit`

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-plans-page` |
| standalone | `true` |
| imports | `[ DecimalPipe, MatButtonModule, MatIconModule, MatProgressBarModule, MatTabsModule, MatTableModule, ActionSpinnerComponent, PageHeaderComponent, ResponsiveDataViewComponent, TomanPipe, ]` |
| template | inline (155 lines) |

- **UI tags used**: `mat-progress-bar`, `mat-tab-group`, `mat-tab`, `mat-icon`
- **Control flow syntax**: `@if`, `@for`
- **Event bindings**: `(click)="recharge(50000)"`, `(click)="recharge(200000)"`, `(click)="upgrade(plan.code)"`, `(click)="adminAdjust(w.userId, 500000)"`, `(click)="adminAdjust(w.userId, -100000)"`, `(click)="adminRecharge(u.userId)"`

**Injected dependencies** (via `inject()`):

- `subService: inject(SubscriptionService)`
- `authService: inject(AuthService)`
- `snackBar: inject(MatSnackBar)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `subService` | `` |  | `inject(SubscriptionService)` |
| `authService` | `` |  | `inject(AuthService)` |
| `snackBar` | `` |  | `inject(MatSnackBar)` |
| `adminCols` | `` |  | `['fullName', 'email', 'role', 'planName', 'tokens', 'actions']` |
| `walletCols` | `` |  | `['fullName', 'email', 'role', 'balance', 'actions']` |
| `isAdmin` | `` |  | `computed(() => this.authService.currentUser()?.role === 'admin')` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `ngOnInit` | `(): void` | no | public |  | 208 |
| `upgrade` | `(code: 'starter' \| 'pro' \| 'enterprise'): void` | no | public |  | 218 |
| `recharge` | `(tokens: number): void` | no | public |  | 227 |
| `chargeWallet` | `(amountToman: number): void` | no | public |  | 236 |
| `adminAdjust` | `(userId: string, amountToman: number): void` | no | public |  | 245 |
| `adminRecharge` | `(userId: string): void` | no | public |  | 254 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
