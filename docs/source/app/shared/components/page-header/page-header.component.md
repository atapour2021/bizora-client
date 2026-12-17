# PageHeaderComponent

[Documentation index](../../../../README.md)

- **Kind**: component
- **Source**: [`src/app/shared/components/page-header/page-header.component.ts`](../../../../../../src/app/shared/components/page-header/page-header.component.ts) (54 lines)

## Purpose

Page heading block with `title` (required), `subtitle`, and `breadcrumb` inputs and content projection for action buttons. Sets the title/breadcrumb in `LayoutService` on init so the header bar stays in sync.

## Notes

- Used at the top of every authenticated page.

## Structure

## Class `PageHeaderComponent`

Source line 5 in `src/app/shared/components/page-header/page-header.component.ts` (54 lines in file).

**Decorators**: 

**Inheritance**: `implements OnInit`

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-page-header` |
| standalone | `true` |
| imports | `[MatIconModule]` |
| template | inline (13 lines) |

- **Control flow syntax**: `@if`

**Injected dependencies** (via `inject()`):

- `layoutService: inject(LayoutService)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `layoutService` | `` |  | `inject(LayoutService)` |
| `title` | `` |  | `input.required<string>()` |
| `subtitle` | `` |  | `input<string>('')` |
| `breadcrumb` | `` |  | `input<string[]>([])` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `ngOnInit` | `(): void` | no | public |  | 49 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
