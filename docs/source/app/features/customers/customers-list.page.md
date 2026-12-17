# CustomersListPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/customers/customers-list.page.ts`](../../../../../src/app/features/customers/customers-list.page.ts) (183 lines)

## Purpose

Route `/customers`. KPIs (total, new, VIP, lifetime value), client-side search and type filter, responsive table/cards with view/edit/delete actions, and link to `/customers/new`. Delete asks for confirmation via `ConfirmDialogComponent` then calls `DELETE /customers/:id`.

## Notes

- Delete is shown to every user although the backend restricts it to `admin`/`manager` (all registered users are manager).
- Snackbar appears immediately; errors rely on the interceptor.
- Customer type `inactive` (backend) has no UI option or filter.

## Structure

## Class `CustomersListPage`

Source line 21 in `src/app/features/customers/customers-list.page.ts` (183 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-customers-list-page` |
| standalone | `true` |
| imports | `[ FormsModule, RouterLink, MatButtonModule, MatIconModule, MatTableModule, MatFormFieldModule, MatInputModule, MatSelectModule, PageHeaderComponent, KpiCardComponent, StatusBadgeComponent, ResponsiveDataViewComponent, TomanPipe, ]` |
| template | inline (103 lines) |

- **UI tags used**: `mat-icon`, `mat-form-field`, `mat-label`, `mat-select`, `mat-option`
- **Router links**: `routerLink="/customers/new"`
- **Event bindings**: `(click)="deleteCustomer(c)"`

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
| `columns` | `` |  | `['name', 'phone', 'email', 'totalPurchases', 'lastPurchaseDate', 'actions']` |
| `search` | `` |  | `signal('')` |
| `typeFilter` | `` |  | `signal('all')` |
| `newCount` | `` |  | `computed(() => this.data.customers().filter((c) => c.type === 'new').length)` |
| `vipCount` | `` |  | `computed(() => this.data.customers().filter((c) => c.type === 'vip').length)` |
| `totalLtv` | `` |  | `computed(() => this.data.customers().reduce((s, c) => s + c.totalPurchases, 0))` |
| `filtered` | `` |  | `computed(() => { const q = this.search().trim().toLowerCase(); return this.data.customers().filter((c) => { const matchQ = !q \|\| c.name.toLowerCase().includes(q) \|\| c.phone.includes(q) \|\| c.email.toLowerCase().includes(q); const matchT = this.typeFilter() === 'all' \|\| c.type === this.typeFilter(); return matchQ && matchT; }); })` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `deleteCustomer` | `(c: Customer): void` | no | public |  | 171 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
