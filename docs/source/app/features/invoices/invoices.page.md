# InvoicesPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/invoices/invoices.page.ts`](../../../../../src/app/features/invoices/invoices.page.ts) (110 lines)

## Purpose

Route `/invoices`. Lists invoices from the store with invoice number, customer, issue date, amount, and status, plus a print action (`window.print()`). Header button "صدور فاکتور از سفارش" calls `POST /invoices/from-order/:orderId` using the newest loaded order (`orders()[0]`).

## Notes

- No order selector: always uses the first order in the store and does nothing if there are no orders.
- No payment recording UI, no invoice detail page, no filters. `paidAmount` and payments from the backend are not shown (frontend `Invoice` model omits them).
- The page shows the snackbar immediately; `BizoraDataService.createInvoiceFromOrder` posts the request and prepends the returned invoice to the invoices signal on success (no full refresh).

## Structure

## Class `InvoicesPage`

Source line 13 in `src/app/features/invoices/invoices.page.ts` (110 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-invoices-page` |
| standalone | `true` |
| imports | `[ RouterLink, MatButtonModule, MatIconModule, MatTableModule, PageHeaderComponent, StatusBadgeComponent, ResponsiveDataViewComponent, TomanPipe, ]` |
| template | inline (67 lines) |

- **UI tags used**: `mat-icon`
- **Router links**: `routerLink="/quotations"`
- **Event bindings**: `(click)="createFromFirstOrder()"`, `(click)="printInvoice()"`

**Injected dependencies** (via `inject()`):

- `data: inject(BizoraDataService)`
- `snackBar: inject(MatSnackBar)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `data` | `` |  | `inject(BizoraDataService)` |
| `snackBar` | `` |  | `inject(MatSnackBar)` |
| `columns` | `` |  | `['invoiceNumber', 'customerName', 'issueDate', 'amount', 'status', 'actions']` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `createFromFirstOrder` | `(): void` | no | public |  | 99 |
| `printInvoice` | `(): void` | no | public |  | 106 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
