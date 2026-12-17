# KpiCardComponent

[Documentation index](../../../../README.md)

- **Kind**: component
- **Source**: [`src/app/shared/components/kpi-card/kpi-card.component.ts`](../../../../../../src/app/shared/components/kpi-card/kpi-card.component.ts) (96 lines)

## Purpose

Metric card with `label`, `value`, `icon`, and optional `comparison` and `changePercent` inputs. Used on dashboard, orders, customers, products, inventory, quotations, accounting, and analytics pages.

## Notes

- No page currently passes `changePercent`; there is no trend comparison in the UI.

## Structure

## Class `KpiCardComponent`

Source line 4 in `src/app/shared/components/kpi-card/kpi-card.component.ts` (96 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-kpi-card` |
| standalone | `true` |
| imports | `[MatIconModule]` |
| template | inline (23 lines) |

- **UI tags used**: `mat-icon`
- **Control flow syntax**: `@if`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `Math` | `` |  | `Math` |
| `label` | `` |  | `input.required<string>()` |
| `value` | `` |  | `input.required<string>()` |
| `icon` | `` |  | `input<string>('insights')` |
| `comparison` | `` |  | `input<string>('')` |
| `changePercent` | `` |  | `input<number \| null>(null)` |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
