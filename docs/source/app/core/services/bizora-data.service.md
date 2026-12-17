# BizoraDataService

[Documentation index](../../../README.md)

- **Kind**: service
- **Source**: [`src/app/core/services/bizora-data.service.ts`](../../../../../src/app/core/services/bizora-data.service.ts) (235 lines)

## Purpose

Main entity signal store and CRUD wrapper. Signals for orders, customers, products, warehouses, movements, quotations, invoices, insights, salesSeries, netProfit, profitMargin, loading, error; computed `totalSales`, `totalOrdersCount`, `inventoryValue`. `refreshAll()` loads eight endpoints with `forkJoin`. Mutation methods call the REST API and update signals on success.

## Notes

- `refreshAll()` calls `GET /orders`, `/customers`, `/products`, `/warehouses`, `/inventory/movements`, `/quotations`, `/invoices`, and `/dashboard/summary`. Each source has `catchError` returning empty data, so failures do not reject the forkJoin.
- The constructor immediately calls `refreshAll()`; since the service is injected on the login page and shell, it fires unauthenticated requests before login and re-loads after login.
- Mutations are fire-and-forget with only `next` handlers (no local error handling): addOrder, updateOrder, updateOrderStatus, addCustomer, updateCustomer, deleteCustomer, addCustomerNote, addProduct, updateProduct, deleteProduct, adjustProductStock, addWarehouse, addQuotation, deleteQuotation, duplicateQuotation, convertQuotationToOrder, createInvoiceFromOrder.
- `adjustProductStock` posts `/inventory/adjust` then reloads `/inventory/movements`.
- `createInvoiceFromOrder` posts `POST /invoices/from-order/:orderId`, prepends the response to the invoices signal on success, and returns `null`. The invoices page calls it.
- `convertQuotationToOrder` posts `POST /quotations/:id/convert`, updates orders/quotations signals on success, and returns `null`. No page calls it; the quotations list uses direct HttpClient.
- Unused by UI: `addWarehouse`.
- Helper functions: `getProductTotalStock`, `getProductStockStatus` (out_of_stock ≤ 0, low_stock ≤ minStock, else in_stock).

## Structure

**Interface `DashboardSummaryResponse`**

| Field | Type | Optional |
|---|---|---|
| `insights` | `AiInsight[]` | no |
| `salesSeries` | `Array<{ label: string; amount: number }>` | yes |
| `netProfit` | `number` | yes |
| `profitMargin` | `number` | yes |

## Class `BizoraDataService`

Source line 25 in `src/app/core/services/bizora-data.service.ts` (235 lines in file).

**Decorators**: `@Injectable({ providedIn: 'root' })`

**Injected dependencies** (via `inject()`):

- `http: inject(HttpClient)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `http` | `` |  | `inject(HttpClient)` |
| `api` | `` |  | `environment.apiUrl` |
| `loading` | `` |  | `signal<boolean>(false)` |
| `error` | `` |  | `signal<string \| null>(null)` |
| `orders` | `` |  | `signal<Order[]>([])` |
| `customers` | `` |  | `signal<Customer[]>([])` |
| `products` | `` |  | `signal<Product[]>([])` |
| `warehouses` | `` |  | `signal<Warehouse[]>([])` |
| `movements` | `` |  | `signal<StockMovement[]>([])` |
| `quotations` | `` |  | `signal<Quotation[]>([])` |
| `invoices` | `` |  | `signal<Invoice[]>([])` |
| `insights` | `` |  | `signal<AiInsight[]>([])` |
| `salesSeries` | `` |  | `signal<Array<{ label: string; amount: number }>>([])` |
| `netProfit` | `` |  | `signal<number>(0)` |
| `profitMargin` | `` |  | `signal<number>(0)` |
| `totalSales` | `` |  | `computed(() => this.orders() .filter((o) => o.orderStatus !== 'cancelled') .reduce((sum, o) => sum + o.totalAmount, 0) )` |
| `totalOrdersCount` | `` |  | `computed(() => this.orders().length)` |
| `inventoryValue` | `` |  | `computed(() => this.products().reduce( (sum, p) => sum + (p.stockCentral + p.stockStore + p.stockOther) * p.purchasePrice, 0 ) )` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `refreshAll` | `(): void` | no | public |  | 64 |
| `getProductTotalStock` | `(product: Product): number` | no | public |  | 101 |
| `getProductStockStatus` | `(product: Product): StockStatus` | no | public |  | 105 |
| `addOrder` | `(order: Omit<Order, 'id' \| 'orderNumber' \| 'timeline'>): void` | no | public |  | 112 |
| `updateOrder` | `(id: string, patch: Partial<Order>): void` | no | public |  | 118 |
| `updateOrderStatus` | `(id: string, status: OrderStatus, note): void` | no | public |  | 124 |
| `addCustomer` | `(customer: Omit<Customer, 'id' \| 'totalPurchases' \| 'ordersCount' \| 'lastPurchaseDate' \| 'registrationDate'>): void` | no | public |  | 130 |
| `updateCustomer` | `(id: string, patch: Partial<Customer>): void` | no | public |  | 138 |
| `deleteCustomer` | `(id: string): void` | no | public |  | 144 |
| `addCustomerNote` | `(id: string, note: string): void` | no | public |  | 150 |
| `addProduct` | `(product: Omit<Product, 'id' \| 'salesCount'>): void` | no | public |  | 156 |
| `updateProduct` | `(id: string, patch: Partial<Product>): void` | no | public |  | 162 |
| `deleteProduct` | `(id: string): void` | no | public |  | 168 |
| `adjustProductStock` | `(productId: string, warehouse: 'central' \| 'store' \| 'other', delta: number, description: string): void` | no | public |  | 174 |
| `addWarehouse` | `(warehouse: Omit<Warehouse, 'id'>): void` | no | public |  | 192 |
| `addQuotation` | `(quotation: Omit<Quotation, 'id' \| 'quotationNumber'>): void` | no | public |  | 198 |
| `deleteQuotation` | `(id: string): void` | no | public |  | 204 |
| `duplicateQuotation` | `(id: string): void` | no | public |  | 210 |
| `convertQuotationToOrder` | `(id: string): Order \| null` | no | public |  | 216 |
| `createInvoiceFromOrder` | `(orderId: string): Invoice \| null` | no | public |  | 228 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
