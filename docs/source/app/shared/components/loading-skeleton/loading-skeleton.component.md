# LoadingSkeletonComponent

[Documentation index](../../../../README.md)

- **Kind**: component
- **Source**: [`src/app/shared/components/loading-skeleton/loading-skeleton.component.ts`](../../../../../../src/app/shared/components/loading-skeleton/loading-skeleton.component.ts) (61 lines)

## Purpose

Shimmer placeholder cards with an input `rows` (default 4). Rendered by `ResponsiveDataViewComponent` while data is loading.

## Structure

## Class `LoadingSkeletonComponent`

Source line 3 in `src/app/shared/components/loading-skeleton/loading-skeleton.component.ts` (61 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-loading-skeleton` |
| standalone | `true` |
| template | inline (11 lines) |

- **Control flow syntax**: `@for`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `rows` | `` |  | `input<number>(4)` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `rowsArray` | `(): number[]` | no | public |  | 57 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
