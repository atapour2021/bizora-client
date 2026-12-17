# EmptyStateComponent

[Documentation index](../../../../README.md)

- **Kind**: component
- **Source**: [`src/app/shared/components/empty-state/empty-state.component.ts`](../../../../../../src/app/shared/components/empty-state/empty-state.component.ts) (51 lines)

## Purpose

Empty-state card with `title`, `description`, `icon`, and optional `actionLabel` input plus `actionClicked` output. Used by `ResponsiveDataViewComponent` and detail pages.

## Notes

- Several detail pages do not bind `actionClicked`, so their action button has no effect.

## Structure

## Class `EmptyStateComponent`

Source line 5 in `src/app/shared/components/empty-state/empty-state.component.ts` (51 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-empty-state` |
| standalone | `true` |
| imports | `[MatIconModule, MatButtonModule]` |
| template | inline (12 lines) |

- **UI tags used**: `mat-icon`
- **Control flow syntax**: `@if`
- **Event bindings**: `(click)="actionClicked.emit()"`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `title` | `` |  | `input<string>('موردی یافت نشد')` |
| `description` | `` |  | `input<string>('اطلاعاتی برای نمایش وجود ندارد.')` |
| `icon` | `` |  | `input<string>('inbox')` |
| `actionLabel` | `` |  | `input<string>('')` |
| `actionClicked` | `` |  | `output<void>()` |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
