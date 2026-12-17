# ChartContainerComponent

[Documentation index](../../../../README.md)

- **Kind**: component
- **Source**: [`src/app/shared/components/chart-container/chart-container.component.ts`](../../../../../../src/app/shared/components/chart-container/chart-container.component.ts) (89 lines)

## Purpose

Highcharts wrapper card with title/subtitle inputs, configurable height (default 280), required Highcharts `options`, a `[chart-actions]` content slot, and automatic re-render when options or theme change. Destroys the chart on component destroy.

## Notes

- Uses `HighchartsService.getBaseOptions()` and merges options; RTL and dark theme aware.
- Used by dashboard and analytics pages.

## Structure

## Class `ChartContainerComponent`

Source line 15 in `src/app/shared/components/chart-container/chart-container.component.ts` (89 lines in file).

**Decorators**: 

**Inheritance**: `implements AfterViewInit, OnDestroy`

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-chart-container` |
| standalone | `true` |
| template | inline (16 lines) |

- **Control flow syntax**: `@if`

**Injected dependencies** (via `inject()`):

- `highchartsService: inject(HighchartsService)`
- `themeService: inject(ThemeService)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `highchartsService` | `` |  | `inject(HighchartsService)` |
| `themeService` | `` |  | `inject(ThemeService)` |
| `chartHost` | `` |  | `viewChild.required<ElementRef<HTMLDivElement>>('chartHost')` |
| `chartInstance` | `Highcharts.Chart \| null` |  | `null` |
| `title` | `` |  | `input<string>('')` |
| `subtitle` | `` |  | `input<string>('')` |
| `height` | `` |  | `input<number>(280)` |
| `options` | `` |  | `input.required<Highcharts.Options>()` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `ngAfterViewInit` | `(): void` | no | public |  | 76 |
| `ngOnDestroy` | `(): void` | no | public |  | 84 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
