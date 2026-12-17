# OrderDetailPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/orders/order-detail.page.ts`](../../../../../src/app/features/orders/order-detail.page.ts) (95 lines)

## Purpose

Route `/orders/:id`. Reads the order from `BizoraDataService.orders()` (no GET by id). Shows customer, status and payment badges, items with line totals, discount, shipping, final total, a status select with all five statuses, and the timeline (raw status code, date, note).

## Notes

- If the order is not in the store, shows `EmptyStateComponent` ("سفارش یافت نشد"); its `actionClicked` is not bound, so the action button does nothing. A hard refresh depends on `refreshAll()` completing.
- Status changes call `updateOrderStatus` and show a snackbar; backend status updates currently fail (P0).
- Tax is not displayed; the select does not filter allowed transitions.

## Structure

## Class `OrderDetailPage`

Source line 14 in `src/app/features/orders/order-detail.page.ts` (95 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-order-detail-page` |
| standalone | `true` |
| imports | `[RouterLink, MatButtonModule, MatIconModule, MatSelectModule, PageHeaderComponent, StatusBadgeComponent, EmptyStateComponent, TomanPipe]` |
| template | inline (55 lines) |

- **UI tags used**: `mat-select`, `mat-option`
- **Control flow syntax**: `@if`, `@for`
- **Router links**: `routerLink="/orders"`
- **Event bindings**: `(selectionChange)="onStatusChange(o.id, $event.value)"`

**Injected dependencies** (via `inject()`):

- `data: inject(BizoraDataService)`
- `snackBar: inject(MatSnackBar)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `data` | `` |  | `inject(BizoraDataService)` |
| `snackBar` | `` |  | `inject(MatSnackBar)` |
| `id` | `` |  | `input.required<string>()` |
| `order` | `` |  | `computed(() => this.data.orders().find((o) => o.id === this.id()))` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `onStatusChange` | `(id: string, status: OrderStatus): void` | no | public |  | 90 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
