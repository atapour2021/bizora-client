# PagePlaceholderComponent

[Documentation index](../../../../README.md)

- **Kind**: component
- **Source**: [`src/app/shared/components/page-placeholder/page-placeholder.component.ts`](../../../../../../src/app/shared/components/page-placeholder/page-placeholder.component.ts) (27 lines)
- **Source**: [`src/app/shared/components/page-placeholder/page-placeholder.component.html`](../../../../../../src/app/shared/components/page-placeholder/page-placeholder.component.html) (27 lines)
- **Source**: [`src/app/shared/components/page-placeholder/page-placeholder.component.scss`](../../../../../../src/app/shared/components/page-placeholder/page-placeholder.component.scss) (112 lines)

## Purpose

Legacy placeholder card with `title`, `description`, `icon`, and `breadcrumb` inputs. Used only by unrouted legacy placeholder pages (`customers.page.ts`, `products.page.ts`, `quotations.page.ts`, `sales.page.ts`).

## Structure

## Class `PagePlaceholderComponent`

Source line 7 in `src/app/shared/components/page-placeholder/page-placeholder.component.ts` (27 lines in file).

**Decorators**: 

**Inheritance**: `implements OnInit`

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-page-placeholder` |
| standalone | `true` |
| templateUrl | `./page-placeholder.component.html` |
| styleUrl | `./page-placeholder.component.scss` |
| imports | `[MatCardModule, MatIconModule, MatButtonModule]` |

**Injected dependencies** (via `inject()`):

- `layoutService: inject(LayoutService)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `layoutService` | `` |  | `inject(LayoutService)` |
| `title` | `` |  | `input.required<string>()` |
| `description` | `` |  | `input<string>('این بخش در حال آماده‌سازی است و به زودی با امکانات کامل در دسترس خواهد بود.')` |
| `icon` | `` |  | `input<string>('construction')` |
| `breadcrumb` | `` |  | `input<string[]>([])` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `ngOnInit` | `(): void` | no | public |  | 22 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
