# ActionSpinnerComponent

[Documentation index](../../../../README.md)

- **Kind**: component
- **Source**: [`src/app/shared/components/action-spinner/action-spinner.component.ts`](../../../../../../src/app/shared/components/action-spinner/action-spinner.component.ts) (23 lines)

## Purpose

Inline loading indicator. Shows a Material spinner when its `active` input is true or when `LoadingService.isMutating()` is true. Used on submit buttons.

## Notes

- Inline template; standalone.

## Structure

## Class `ActionSpinnerComponent`

Source line 5 in `src/app/shared/components/action-spinner/action-spinner.component.ts` (23 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-action-spinner` |
| standalone | `true` |
| imports | `[MatProgressSpinnerModule]` |
| template | inline (5 lines) |

- **UI tags used**: `mat-spinner`
- **Control flow syntax**: `@if`

**Injected dependencies** (via `inject()`):

- `loadingService: inject(LoadingService)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `loadingService` | `` |  | `inject(LoadingService)` |
| `active` | `` |  | `input<boolean>(false)` |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
