# HighchartsService

[Documentation index](../../../README.md)

- **Kind**: service
- **Source**: [`src/app/shared/services/highcharts.service.ts`](../../../../../src/app/shared/services/highcharts.service.ts) (124 lines)

## Purpose

Highcharts theming helper. `getBaseOptions()` returns shared chart options (transparent background, Vazirmatn font, credits disabled, theme-aware axis/tooltip/legend colors, RTL legend, pie label style); `mergeOptions(options)` merges per-chart options for chart, xAxis, yAxis, legend, tooltip, and pie plot options.

## Notes

- Used only by `ChartContainerComponent`.
- Reads current theme to pick light/dark colors.

## Structure

## Class `HighchartsService`

Source line 9 in `src/app/shared/services/highcharts.service.ts` (124 lines in file).

**Decorators**: `@Injectable({ providedIn: 'root' })`

**Injected dependencies** (via `inject()`):

- `themeService: inject(ThemeService)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `engine` | `` |  | `Highcharts` |
| `themeService` | `` |  | `inject(ThemeService)` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `getBaseOptions` | `(): Highcharts.Options` | no | public |  | 14 |
| `mergeOptions` | `(options: Highcharts.Options): Highcharts.Options` | no | public |  | 78 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
