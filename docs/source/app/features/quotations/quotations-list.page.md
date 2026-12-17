# QuotationsListPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/quotations/quotations-list.page.ts`](../../../../../src/app/features/quotations/quotations-list.page.ts) (191 lines)

## Purpose

Route `/quotations`. KPIs (total, pending, accepted), client-side search and status filter, responsive table/cards with view/convert/duplicate/delete actions, and links to `/quotations/new` and `/invoices`.

## Notes

- Convert uses native `window.confirm` then calls `POST /quotations/:id/convert` directly; on success calls `refreshAll()` and shows a snackbar with a "مشاهده سفارش‌ها" action. Conversion currently fails via the order timeline bug (P0).
- Duplicate calls `data.duplicateQuotation` (`POST /:id/duplicate`); delete uses confirmation on desktop and directly calls `data.deleteQuotation` on mobile without confirmation (inconsistent with Material dialogs elsewhere).
- Quotations created from the API are not org-scoped in the backend (P0).

## Structure

## Class `QuotationsListPage`

Source line 20 in `src/app/features/quotations/quotations-list.page.ts` (191 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-quotations-list-page` |
| standalone | `true` |
| imports | `[ FormsModule, RouterLink, MatButtonModule, MatIconModule, MatTableModule, MatFormFieldModule, MatInputModule, MatSelectModule, PageHeaderComponent, KpiCardComponent, StatusBadgeComponent, ResponsiveDataViewComponent, TomanPipe, ]` |
| template | inline (101 lines) |

- **UI tags used**: `mat-icon`, `mat-form-field`, `mat-label`, `mat-select`, `mat-option`
- **Router links**: `routerLink="/invoices"`, `routerLink="/quotations/new"`
- **Event bindings**: `(click)="convert(q.id)"`, `(click)="data.duplicateQuotation(q.id)"`, `(click)="data.deleteQuotation(q.id)"`, `(click)="remove(q.id)"`

**Injected dependencies** (via `inject()`):

- `data: inject(BizoraDataService)`
- `http: inject(HttpClient)`
- `router: inject(Router)`
- `snackBar: inject(MatSnackBar)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `data` | `` |  | `inject(BizoraDataService)` |
| `http` | `` |  | `inject(HttpClient)` |
| `router` | `` |  | `inject(Router)` |
| `snackBar` | `` |  | `inject(MatSnackBar)` |
| `columns` | `` |  | `['quotationNumber', 'customerName', 'issueDate', 'totalAmount', 'status', 'actions']` |
| `search` | `` |  | `signal('')` |
| `statusFilter` | `` |  | `signal('all')` |
| `pendingCount` | `` |  | `computed(() => this.data.quotations().filter((q) => q.status === 'pending').length)` |
| `acceptedCount` | `` |  | `computed(() => this.data.quotations().filter((q) => q.status === 'accepted').length)` |
| `filtered` | `` |  | `computed(() => { const q = this.search().trim().toLowerCase(); return this.data.quotations().filter((item) => { const matchQ = !q \|\| item.quotationNumber.toLowerCase().includes(q) \|\| item.customerName.toLowerCase().includes(q); const matchS = this.statusFilter() === 'all' \|\| item.status === this.statusFilter(); return matchQ && matchS; }); })` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `convert` | `(id: string): void` | no | public |  | 168 |
| `remove` | `(id: string): void` | no | public |  | 181 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
