# ProductsListPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/products/products-list.page.ts`](../../../../../src/app/features/products/products-list.page.ts) (199 lines)

## Purpose

Route `/products`. KPIs (total, active, low stock, inventory value), client-side search by name/SKU and stock-status filter, responsive table/cards with thumbnails (fallback `assets/icon/favicon.png`), view/edit/delete actions, and link to `/products/new`.

## Notes

- Delete confirms with `ConfirmDialogComponent` then calls `DELETE /products/:id` (backend roles admin/manager).
- Uses `BizoraDataService.getProductStockStatus`.

## Structure

## Class `ProductsListPage`

Source line 21 in `src/app/features/products/products-list.page.ts` (199 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-products-list-page` |
| standalone | `true` |
| imports | `[ FormsModule, RouterLink, MatButtonModule, MatIconModule, MatTableModule, MatFormFieldModule, MatInputModule, MatSelectModule, PageHeaderComponent, KpiCardComponent, StatusBadgeComponent, ResponsiveDataViewComponent, TomanPipe, ]` |
| template | inline (112 lines) |

- **UI tags used**: `mat-icon`, `mat-form-field`, `mat-label`, `mat-select`, `mat-option`
- **Router links**: `routerLink="/products/new"`
- **Event bindings**: `(click)="deleteProduct(p)"`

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
| `columns` | `` |  | `['name', 'sku', 'category', 'sellingPrice', 'stock', 'status', 'actions']` |
| `search` | `` |  | `signal('')` |
| `stockFilter` | `` |  | `signal('all')` |
| `activeCount` | `` |  | `computed(() => this.data.products().filter((p) => p.active).length)` |
| `lowStockCount` | `` |  | `computed(() => this.data.products().filter((p) => this.data.getProductStockStatus(p) === 'low_stock').length )` |
| `filtered` | `` |  | `computed(() => { const q = this.search().trim().toLowerCase(); return this.data.products().filter((p) => { const matchQ = !q \|\| p.name.toLowerCase().includes(q) \|\| p.sku.toLowerCase().includes(q); const matchS = this.stockFilter() === 'all' \|\| this.data.getProductStockStatus(p) === this.stockFilter(); return matchQ && matchS; }); })` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `onImgError` | `(event: Event): void` | no | public |  | 183 |
| `deleteProduct` | `(p: Product): void` | no | public |  | 187 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
