# DashboardPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/dashboard/dashboard.page.ts`](../../../../../src/app/features/dashboard/dashboard.page.ts) (81 lines)
- **Source**: [`src/app/features/dashboard/dashboard.page.html`](../../../../../src/app/features/dashboard/dashboard.page.html) (169 lines)
- **Source**: [`src/app/features/dashboard/dashboard.page.scss`](../../../../../src/app/features/dashboard/dashboard.page.scss) (116 lines)

## Purpose

Route `/dashboard`. Greeting with user first name and current Jalali date; header links to `/analytics` and `/quotations/new`. KPI cards, sales areaspline chart from `BizoraDataService.salesSeries()`, rule-based insights panel, recent orders, inventory alerts, top products, and recent customers.

## Notes

- KPIs are computed mostly client-side from store arrays: total sales from non-cancelled orders, order count, customer count, inventory value from products; net profit comes from the backend dashboard summary signal.
- The روزانه/ماهانه toggle only changes a local `period` signal and is not connected to data.
- Chart shows "بدون داده" when the series is empty; sections render nothing when arrays are empty.
- Insights come from `GET /dashboard/summary` via BusinessRulesService and link to their `actionRoute`.

## Structure

## Class `DashboardPage`

Source line 15 in `src/app/features/dashboard/dashboard.page.ts` (81 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-dashboard-page` |
| standalone | `true` |
| templateUrl | `./dashboard.page.html` |
| styleUrl | `./dashboard.page.scss` |
| imports | `[ RouterLink, MatButtonModule, MatButtonToggleModule, MatIconModule, PageHeaderComponent, KpiCardComponent, ChartContainerComponent, StatusBadgeComponent, TomanPipe, ]` |

**Injected dependencies** (via `inject()`):

- `data: inject(BizoraDataService)`
- `auth: inject(AuthService)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `data` | `` |  | `inject(BizoraDataService)` |
| `auth` | `` |  | `inject(AuthService)` |
| `period` | `` |  | `signal<'daily' \| 'monthly'>('monthly')` |
| `greetingTitle` | `` |  | `computed(() => { const firstName = this.auth.currentUser()?.fullName?.trim().split(/\s+/)[0] \|\| 'کاربر'; return 'سلام ${firstName}، روز بخیر'; })` |
| `greetingSubtitle` | `` |  | `computed(() => { const today = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year: 'numeric', month: 'long', day: 'numeric', }).format(new Date()); return 'خلاصه عملکرد کسب‌وکار تا ${today}'; })` |
| `recentOrders` | `` |  | `computed(() => this.data.orders().slice(0, 5))` |
| `alertProducts` | `` |  | `computed(() => this.data.products().filter((p) => this.data.getProductStockStatus(p) !== 'in_stock') )` |
| `topProducts` | `` |  | `computed(() => [...this.data.products()].sort((a, b) => b.salesCount - a.salesCount).slice(0, 4) )` |
| `recentCustomers` | `` |  | `computed(() => this.data.customers().slice(0, 4))` |
| `salesChartOptions` | `` |  | `computed<Highcharts.Options>(() => { const liveSeries = this.data.salesSeries(); const categories = liveSeries.length > 0 ? liveSeries.map((s) => s.label) : ['بدون داده']; const currentData = liveSeries.length > 0 ? liveSeries.map((s) => s.amount) : [0]; return { chart: { type: 'areaspline' }, xAxis: { categories }, yAxis: { title: { text: 'میلیون تومان' } }, series: [ { name: 'فروش (میلیون تومان)', type: 'areaspline', data: currentData, color: '#5b4df7', fillOpacity: 0.14, }, ], }; })` |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
