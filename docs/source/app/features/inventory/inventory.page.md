# InventoryPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/inventory/inventory.page.ts`](../../../../../src/app/features/inventory/inventory.page.ts) (233 lines)

## Purpose

Route `/inventory`. KPIs (inventory value, product count, low stock, out of stock), a hardcoded AI banner, and three Material tabs: product stock (with quick +5 / −1 adjustments), stock movements, and warehouses.

## Notes

- Quick adjust buttons call `data.adjustProductStock(productId, "central", delta, description)` then reload movements (`POST /inventory/adjust` is restricted to admin/manager). Only the central bucket is adjustable in the UI; store/other stock are display-only.
- Hardcoded banner names "هدفون بی‌سیم نویزکنسلینگ" and "ساعت هوشمند سری ۹" / suggestion 15.
- Warehouses tab is read-only (no create UI despite `POST /warehouses` and unused `addWarehouse`).
- Movement type shows the raw English code (`in`/`out`); source/destination warehouses appear only in the mobile card.
- Success snackbar is shown immediately (fire-and-forget).

## Structure

## Class `InventoryPage`

Source line 19 in `src/app/features/inventory/inventory.page.ts` (233 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-inventory-page` |
| standalone | `true` |
| imports | `[ FormsModule, RouterLink, MatButtonModule, MatIconModule, MatTabsModule, MatTableModule, MatFormFieldModule, MatInputModule, MatProgressBarModule, PageHeaderComponent, KpiCardComponent, StatusBadgeComponent, ResponsiveDataViewComponent, TomanPipe, ]` |
| template | inline (164 lines) |

- **UI tags used**: `mat-icon`, `mat-tab-group`, `mat-tab`, `mat-form-field`, `mat-label`, `mat-progress-bar`
- **Control flow syntax**: `@if`, `@for`
- **Event bindings**: `(click)="adjust(p.id, 5)"`, `(click)="adjust(p.id, -1)"`

**Injected dependencies** (via `inject()`):

- `data: inject(BizoraDataService)`
- `snackBar: inject(MatSnackBar)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `data` | `` |  | `inject(BizoraDataService)` |
| `snackBar` | `` |  | `inject(MatSnackBar)` |
| `search` | `` |  | `signal('')` |
| `stockCols` | `` |  | `['name', 'central', 'store', 'total', 'status', 'actions']` |
| `movCols` | `` |  | `['productName', 'type', 'quantity', 'date', 'description']` |
| `lowStockCount` | `` |  | `computed(() => this.data.products().filter((p) => this.data.getProductStockStatus(p) === 'low_stock').length)` |
| `outOfStockCount` | `` |  | `computed(() => this.data.products().filter((p) => this.data.getProductStockStatus(p) === 'out_of_stock').length)` |
| `filteredProducts` | `` |  | `computed(() => { const q = this.search().trim().toLowerCase(); return this.data.products().filter((p) => !q \|\| p.name.toLowerCase().includes(q)); })` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `adjust` | `(productId: string, delta: number): void` | no | public |  | 228 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
