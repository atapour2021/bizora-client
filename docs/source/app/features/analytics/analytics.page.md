# AnalyticsPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/analytics/analytics.page.ts`](../../../../../src/app/features/analytics/analytics.page.ts) (204 lines)

## Purpose

Route `/analytics`. Range toggle (3m/6m/12m), KPIs (revenue, net profit, margin, average order value), six Highcharts charts (revenue, profit, orders, category donut, channel bar, top products), and an AI question box calling `POST /analytics/ask`.

## Notes

- `GET /analytics/summary?range=` is called twice on init: once from an `effect()` on the range signal in the constructor and once from `ngOnInit` (duplicate request).
- Backend ignores `range` and always returns six months; `/analytics/ask` returns a fixed template answer.
- Top-products chart falls back to hardcoded categories `["لپ‌تاپ Pro 15","هدفون بی‌سیم"]` and data `[48,134]` when the product list is empty.
- No plan feature check in the UI or backend analytics module; no local error/loading handling.

## Structure

**Interface `AnalyticsSummaryDto`**

| Field | Type | Optional |
|---|---|---|
| `revenue` | `number` | no |
| `netProfit` | `number` | no |
| `profitMargin` | `number` | no |
| `avgOrderValue` | `number` | no |
| `categoryShare` | `Array<{ name: string; y: number }>` | no |
| `topProducts` | `Array<{ name: string; salesCount: number }>` | no |
| `monthlySeries` | `Array<{ label: string; revenue: number; profit: number; orders: number }>` | no |
| `channelShare` | `Array<{ channel: string; label: string; revenue: number; count: number; percent: number }>` | no |

## Class `AnalyticsPage`

Source line 27 in `src/app/features/analytics/analytics.page.ts` (204 lines in file).

**Decorators**: 

**Inheritance**: `implements OnInit`

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-analytics-page` |
| standalone | `true` |
| imports | `[ FormsModule, MatButtonModule, MatButtonToggleModule, MatFormFieldModule, MatInputModule, MatIconModule, PageHeaderComponent, KpiCardComponent, ChartContainerComponent, TomanPipe, ]` |
| template | inline (40 lines) |

- **UI tags used**: `mat-button-toggle-group`, `mat-button-toggle`, `mat-form-field`, `mat-label`
- **Control flow syntax**: `@if`
- **Event bindings**: `(change)="range.set($event.value)"`, `(click)="askAi()"`

**Injected dependencies** (via `inject()`):

- `http: inject(HttpClient)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `http` | `` |  | `inject(HttpClient)` |
| `range` | `` |  | `signal<'3m' \| '6m' \| '12m'>('6m')` |
| `aiQuestion` | `` |  | `signal('')` |
| `aiAnswer` | `` |  | `signal('')` |
| `summary` | `` |  | `signal<AnalyticsSummaryDto>({ revenue: 0, netProfit: 0, profitMargin: 0, avgOrderValue: 0, categoryShare: [], topProducts: [], monthlySeries: [], channelShare: [], })` |
| `revenueChart` | `` |  | `computed<Highcharts.Options>(() => { const series = this.summary().monthlySeries ?? []; return { chart: { type: 'areaspline' }, xAxis: { categories: series.map((s) => s.label) }, series: [ { name: 'درآمد واقعی (میلیون تومان)', type: 'areaspline', color: '#5b4df7', fillOpacity: 0.12, data: series.map((s) => Math.round(s.revenue / 1_000_000)), }, ], }; })` |
| `profitChart` | `` |  | `computed<Highcharts.Options>(() => { const series = this.summary().monthlySeries ?? []; return { chart: { type: 'column' }, xAxis: { categories: series.map((s) => s.label) }, series: [ { name: 'سود خالص (میلیون تومان)', type: 'column', color: '#10b981', data: series.map((s) => Math.round(s.profit / 1_000_000)), }, ], }; })` |
| `ordersChart` | `` |  | `computed<Highcharts.Options>(() => { const series = this.summary().monthlySeries ?? []; return { chart: { type: 'line' }, xAxis: { categories: series.map((s) => s.label) }, series: [{ name: 'سفارش‌ها', type: 'line', color: '#5b4df7', data: series.map((s) => s.orders) }], }; })` |
| `categoryChart` | `` |  | `computed<Highcharts.Options>(() => ({ chart: { type: 'pie' }, series: [ { name: 'سهم درآمد', type: 'pie', innerSize: '55%', data: this.summary().categoryShare, }, ], }))` |
| `channelsChart` | `` |  | `computed<Highcharts.Options>(() => { const channels = this.summary().channelShare ?? []; return { chart: { type: 'bar' }, xAxis: { categories: channels.map((c) => c.label) }, series: [{ name: 'فروش (٪)', type: 'bar', color: '#5b4df7', data: channels.map((c) => c.percent) }], }; })` |
| `topProductsChart` | `` |  | `computed<Highcharts.Options>(() => { const top = this.summary().topProducts; return { chart: { type: 'column' }, xAxis: { categories: top.length > 0 ? top.map((p) => p.name) : ['لپ‌تاپ Pro 15', 'هدفون بی‌سیم'] }, series: [{ name: 'تعداد فروش', type: 'column', color: '#7c6ff9', data: top.length > 0 ? top.map((p) => p.salesCount) : [48, 134] }], }; })` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `ngOnInit` | `(): void` | no | public |  | 112 |
| `loadSummary` | `(range: string): void` | no | private/protected |  | 116 |
| `askAi` | `(): void` | no | public |  | 196 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
