# ResponsiveDataViewComponent<T>

[Documentation index](../../../../README.md)

- **Kind**: component
- **Source**: [`src/app/shared/components/responsive-data-view/responsive-data-view.component.ts`](../../../../../../src/app/shared/components/responsive-data-view/responsive-data-view.component.ts) (69 lines)

## Purpose

Generic responsive list wrapper. Inputs: `items`, `loading`, `emptyTitle`, `emptyDescription`, `emptyIcon`, `trackByFn`; content children: `#mobileCard` template and `#desktopTable` template. Renders loading skeleton while loading or while `LoadingService.isFetching()`, an empty state when no items, mobile cards on small screens, or the projected desktop table.

## Notes

- Used by list pages: orders, customers, products, inventory, quotations, invoices, plans admin tables, etc.

## Structure

## Class `ResponsiveDataViewComponent`

Source line 8 in `src/app/shared/components/responsive-data-view/responsive-data-view.component.ts` (69 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-responsive-data-view` |
| standalone | `true` |
| imports | `[NgTemplateOutlet, EmptyStateComponent, LoadingSkeletonComponent]` |
| template | inline (23 lines) |

- **Control flow syntax**: `@if`, `@for`

**Injected dependencies** (via `inject()`):

- `layoutService: inject(LayoutService)`
- `loadingService: inject(LoadingService)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `layoutService` | `` |  | `inject(LayoutService)` |
| `loadingService` | `` |  | `inject(LoadingService)` |
| `items` | `` |  | `input.required<readonly T[]>()` |
| `loading` | `` |  | `input<boolean>(false)` |
| `emptyTitle` | `` |  | `input<string>('موردی یافت نشد')` |
| `emptyDescription` | `` |  | `input<string>('اطلاعاتی برای نمایش وجود ندارد.')` |
| `emptyIcon` | `` |  | `input<string>('inbox')` |
| `trackByFn` | `` |  | `input<(item: T, index: number) => unknown>((item: T, index: number) => { if (item && typeof item === 'object' && 'id' in item) { return (item as { id: unknown }).id; } return index; })` |
| `mobileCardTemplate` | `` |  | `contentChild<TemplateRef<{ $implicit: T; index: number }>>('mobileCard')` |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
