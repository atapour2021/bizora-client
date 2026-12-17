# ProductDetailPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/products/product-detail.page.ts`](../../../../../src/app/features/products/product-detail.page.ts) (56 lines)

## Purpose

Route `/products/:id`. Reads from the store; shows purchase/selling price, margin percent, sales count, stock status, stock split (central/store/other), and min stock, with an edit link.

## Notes

- Does not display the product image.
- Not-found depends on store loading (no GET by id).

## Structure

## Class `ProductDetailPage`

Source line 10 in `src/app/features/products/product-detail.page.ts` (56 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-product-detail-page` |
| standalone | `true` |
| imports | `[RouterLink, MatButtonModule, PageHeaderComponent, StatusBadgeComponent, EmptyStateComponent, TomanPipe]` |
| template | inline (27 lines) |

- **Control flow syntax**: `@if`
- **Router links**: `routerLink="/products"`

**Injected dependencies** (via `inject()`):

- `data: inject(BizoraDataService)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `data` | `` |  | `inject(BizoraDataService)` |
| `id` | `` |  | `input.required<string>()` |
| `product` | `` |  | `computed(() => this.data.products().find((p) => p.id === this.id()))` |
| `profitMargin` | `` |  | `computed(() => { const p = this.product(); if (!p \|\| p.sellingPrice <= 0) return 0; return Math.round(((p.sellingPrice - p.purchasePrice) / p.sellingPrice) * 100); })` |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
