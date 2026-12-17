# AccountingPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/accounting/accounting.page.ts`](../../../../../src/app/features/accounting/accounting.page.ts) (269 lines)

## Purpose

Route `/accounting`. Calls `GET /accounting/overview` on init and shows KPIs (revenue, net profit, cash inflow, receivables) and tabs: P&L/cash chart, chart of accounts, journal entries, receivables, and receipt OCR.

## Notes

- Initial local state is zeroed P&L/cashFlow with empty lists, so a 403 (starter plan lacks accounting) shows zeros and only the interceptor snackbar; there is no upsell panel.
- OCR tab accepts a file input but only captures `file.name` into `selectedFileName` (default `receipt.jpg`), plus an optional text hint; it sends `POST /accounting/ocr {fileName, rawTextHint}`. The file is never uploaded or read. The JSON draft is displayed in a `<pre>` block with a snackbar that nothing was auto-posted.
- All reports are derived by the backend from orders/invoices/products; there is no persistent ledger.

## Structure

**Interface `AccountingOverview`**

| Field | Type | Optional |
|---|---|---|
| `pnl` | `{ totalRevenue: number; cogs: number; totalDiscounts: number; grossProfit: number; netProfit: number }` | no |
| `cashFlow` | `{ cashInflow: number; receivables: number; inventoryAsset: number }` | no |
| `accounts` | `Array<{ code: string; name: string; category: string; balance: number }>` | no |
| `journalEntries` | `Array<{ id: string; date: string; reference: string; description: string; debitAccount: string; creditAccount: string; amount: number; }>` | no |
| `receivableInvoices` | `Array<{ id: string; invoiceNumber: string; customerName: string; dueDate: string; total: number; paid: number; remaining: number; status: string; }>` | no |
| `schemaNote` | `string` | no |

## Class `AccountingPage`

Source line 47 in `src/app/features/accounting/accounting.page.ts` (269 lines in file).

**Decorators**: 

**Inheritance**: `implements OnInit`

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-accounting-page` |
| standalone | `true` |
| imports | `[ JsonPipe, FormsModule, MatButtonModule, MatIconModule, MatTabsModule, MatTableModule, MatFormFieldModule, MatInputModule, PageHeaderComponent, KpiCardComponent, ChartContainerComponent, ResponsiveDataViewComponent, StatusBadgeComponent, TomanPipe, ]` |
| template | inline (129 lines) |

- **UI tags used**: `mat-tab-group`, `mat-tab`, `mat-form-field`, `mat-label`, `mat-icon`
- **Control flow syntax**: `@if`
- **Event bindings**: `(change)="onFileSelected($event)"`, `(click)="runOcr()"`

**Injected dependencies** (via `inject()`):

- `http: inject(HttpClient)`
- `snackBar: inject(MatSnackBar)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `http` | `` |  | `inject(HttpClient)` |
| `snackBar` | `` |  | `inject(MatSnackBar)` |
| `accountCols` | `` |  | `['code', 'name', 'category', 'balance']` |
| `journalCols` | `` |  | `['date', 'reference', 'debitAccount', 'creditAccount', 'amount']` |
| `recCols` | `` |  | `['invoiceNumber', 'customerName', 'remaining', 'status']` |
| `overview` | `` |  | `signal<AccountingOverview>({ pnl: { totalRevenue: 0, cogs: 0, totalDiscounts: 0, grossProfit: 0, netProfit: 0 }, cashFlow: { cashInflow: 0, receivables: 0, inventoryAsset: 0 }, accounts: [], journalEntries: [], receivableInvoices: [], schemaNote: '', })` |
| `selectedFileName` | `` |  | `signal('receipt.jpg')` |
| `ocrHint` | `` |  | `signal('')` |
| `ocrLoading` | `` |  | `signal(false)` |
| `ocrDraft` | `` |  | `signal<Record<string, unknown> \| null>(null)` |
| `pnlChart` | `` |  | `computed<Highcharts.Options>(() => { const p = this.overview().pnl; const c = this.overview().cashFlow; return { chart: { type: 'column' }, xAxis: { categories: ['درآمد کل', 'بهای تمام‌شده', 'سود خالص', 'ورودی نقد', 'دریافتنی‌ها'] }, series: [{ name: 'تومان', type: 'column', color: '#5b4df7', data: [p.totalRevenue, p.cogs, p.netProfit, c.cashInflow, c.receivables], }], }; })` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `ngOnInit` | `(): void` | no | public |  | 240 |
| `onFileSelected` | `(event: Event): void` | no | public |  | 246 |
| `runOcr` | `(): void` | no | public |  | 252 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
