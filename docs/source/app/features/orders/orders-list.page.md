# OrdersListPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/orders/orders-list.page.ts`](../../../../../src/app/features/orders/orders-list.page.ts) (242 lines)

## Purpose

Route `/orders`. KPIs (total orders, total sales, delivered, pending confirmation), client-side filters (search, order status, payment status, channel), and responsive table/mobile cards via `ResponsiveDataViewComponent`. Actions: view, edit, change status, print, cancel.

## Notes

- Status changes call `data.updateOrderStatus(id, status)` and show a success snackbar immediately (fire-and-forget). Status choices ignore backend transition rules; invalid transitions return 400.
- Cancel uses `ConfirmDialogComponent`, then `PATCH /orders/:id/status` with `cancelled` and a note.
- Print calls `window.print()` (prints the whole page).
- The backend status endpoint currently fails on the timeline field bug (P0).

## Structure

## Class `OrdersListPage`

Source line 22 in `src/app/features/orders/orders-list.page.ts` (242 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-orders-list-page` |
| standalone | `true` |
| imports | `[ FormsModule, RouterLink, MatButtonModule, MatIconModule, MatTableModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatMenuModule, PageHeaderComponent, KpiCardComponent, StatusBadgeComponent, ResponsiveDataViewComponent, TomanPipe, ]` |
| template | inline (147 lines) |

- **UI tags used**: `mat-icon`, `mat-form-field`, `mat-label`, `mat-select`, `mat-option`, `mat-menu`
- **Router links**: `routerLink="/orders/new"`
- **Event bindings**: `(click)="changeStatus(o, 'delivered')"`, `(click)="printOrder(o)"`, `(click)="cancelOrder(o)"`

**Injected dependencies** (via `inject()`):

- `data: inject(BizoraDataService)`
- `dialog: inject(MatDialog)`
- `snackBar: inject(MatSnackBar)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `data` | `` |  | `inject(BizoraDataService)` |
| `dialog` | `` |  | `inject(MatDialog)` |
| `snackBar` | `` |  | `inject(MatSnackBar)` |
| `displayedColumns` | `` |  | `['orderNumber', 'customerName', 'date', 'totalAmount', 'paymentStatus', 'orderStatus', 'actions']` |
| `search` | `` |  | `signal('')` |
| `statusFilter` | `` |  | `signal('all')` |
| `paymentFilter` | `` |  | `signal('all')` |
| `channelFilter` | `` |  | `signal('all')` |
| `deliveredCount` | `` |  | `computed(() => this.data.orders().filter((o) => o.orderStatus === 'delivered').length)` |
| `pendingCount` | `` |  | `computed(() => this.data.orders().filter((o) => o.orderStatus === 'pending_confirmation').length)` |
| `filteredOrders` | `` |  | `computed(() => { const q = this.search().trim().toLowerCase(); return this.data.orders().filter((o) => { const matchQ = !q \|\| o.orderNumber.toLowerCase().includes(q) \|\| o.customerName.toLowerCase().includes(q); const matchS = this.statusFilter() === 'all' \|\| o.orderStatus === this.statusFilter(); const matchP = this.paymentFilter() === 'all' \|\| o.paymentStatus === this.paymentFilter(); const matchC = this.channelFilter() === 'all' \|\| o.channel === this.channelFilter(); return matchQ && matchS && matchP && matchC; }); })` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `changeStatus` | `(order: Order, status: OrderStatus): void` | no | public |  | 220 |
| `cancelOrder` | `(order: Order): void` | no | public |  | 225 |
| `printOrder` | `(order: Order): void` | no | public |  | 237 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
