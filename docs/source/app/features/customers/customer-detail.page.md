# CustomerDetailPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/customers/customer-detail.page.ts`](../../../../../src/app/features/customers/customer-detail.page.ts) (78 lines)

## Purpose

Route `/customers/:id`. Reads the customer from the store; shows company, address, total purchases, orders count, registration date, notes list, and add-note form (`POST /customers/:id/notes`); links to create an order (customer not preselected) and edit.

## Notes

- Shows hardcoded "پیشنهاد AI" text (not real AI data).
- Empty state action is not bound; hard refresh depends on `refreshAll()` completing.

## Structure

## Class `CustomerDetailPage`

Source line 14 in `src/app/features/customers/customer-detail.page.ts` (78 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-customer-detail-page` |
| standalone | `true` |
| imports | `[FormsModule, RouterLink, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule, PageHeaderComponent, EmptyStateComponent, TomanPipe]` |
| template | inline (37 lines) |

- **UI tags used**: `mat-form-field`, `mat-label`
- **Control flow syntax**: `@if`, `@for`
- **Router links**: `routerLink="/customers"`, `routerLink="/orders/new"`
- **Event bindings**: `(click)="addNote(c.id)"`

**Injected dependencies** (via `inject()`):

- `data: inject(BizoraDataService)`
- `snackBar: inject(MatSnackBar)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `data` | `` |  | `inject(BizoraDataService)` |
| `snackBar` | `` |  | `inject(MatSnackBar)` |
| `id` | `` |  | `input.required<string>()` |
| `newNote` | `` |  | `signal('')` |
| `customer` | `` |  | `computed(() => this.data.customers().find((c) => c.id === this.id()))` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `addNote` | `(id: string): void` | no | public |  | 70 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
