# QuotationDetailPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/quotations/quotation-detail.page.ts`](../../../../../src/app/features/quotations/quotation-detail.page.ts) (36 lines)

## Purpose

Route `/quotations/:id`. Read-only summary card from the store showing status, issue date, expiry date, and total amount.

## Notes

- Does not display items, terms, customer, or actions; no GET by id.

## Structure

## Class `QuotationDetailPage`

Source line 10 in `src/app/features/quotations/quotation-detail.page.ts` (36 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-quotation-detail-page` |
| standalone | `true` |
| imports | `[RouterLink, MatButtonModule, PageHeaderComponent, StatusBadgeComponent, EmptyStateComponent, TomanPipe]` |
| template | inline (15 lines) |

- **Control flow syntax**: `@if`
- **Router links**: `routerLink="/quotations"`

**Injected dependencies** (via `inject()`):

- `data: inject(BizoraDataService)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `data` | `` |  | `inject(BizoraDataService)` |
| `id` | `` |  | `input.required<string>()` |
| `quotation` | `` |  | `computed(() => this.data.quotations().find((q) => q.id === this.id()))` |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
