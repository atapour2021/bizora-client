import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { catchError, forkJoin, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  AiInsight,
  Customer,
  Invoice,
  Order,
  OrderStatus,
  Product,
  Quotation,
  StockMovement,
  StockStatus,
  Warehouse,
} from '../models/business.model';

interface DashboardSummaryResponse {
  insights: AiInsight[];
  salesSeries?: Array<{ label: string; amount: number }>;
  netProfit?: number;
  profitMargin?: number;
}

@Injectable({ providedIn: 'root' })
export class BizoraDataService {
  private readonly http = inject(HttpClient);
  private readonly api = environment.apiUrl;

  readonly loading = signal<boolean>(false);
  readonly error = signal<string | null>(null);

  readonly orders = signal<Order[]>([]);
  readonly customers = signal<Customer[]>([]);
  readonly products = signal<Product[]>([]);
  readonly warehouses = signal<Warehouse[]>([]);
  readonly movements = signal<StockMovement[]>([]);
  readonly quotations = signal<Quotation[]>([]);
  readonly invoices = signal<Invoice[]>([]);
  readonly insights = signal<AiInsight[]>([]);
  readonly salesSeries = signal<Array<{ label: string; amount: number }>>([]);
  readonly netProfit = signal<number>(0);
  readonly profitMargin = signal<number>(0);

  readonly totalSales = computed(() =>
    this.orders()
      .filter((o) => o.orderStatus !== 'cancelled')
      .reduce((sum, o) => sum + o.totalAmount, 0)
  );

  readonly totalOrdersCount = computed(() => this.orders().length);

  readonly inventoryValue = computed(() =>
    this.products().reduce(
      (sum, p) => sum + (p.stockCentral + p.stockStore + p.stockOther) * p.purchasePrice,
      0
    )
  );

  constructor() {
    this.refreshAll();
  }

  refreshAll(): void {
    this.loading.set(true);
    this.error.set(null);

    forkJoin({
      orders: this.http.get<Order[]>(`${this.api}/orders`).pipe(catchError(() => of([]))),
      customers: this.http.get<Customer[]>(`${this.api}/customers`).pipe(catchError(() => of([]))),
      products: this.http.get<Product[]>(`${this.api}/products`).pipe(catchError(() => of([]))),
      warehouses: this.http.get<Warehouse[]>(`${this.api}/warehouses`).pipe(catchError(() => of([]))),
      movements: this.http.get<StockMovement[]>(`${this.api}/inventory/movements`).pipe(catchError(() => of([]))),
      quotations: this.http.get<Quotation[]>(`${this.api}/quotations`).pipe(catchError(() => of([]))),
      invoices: this.http.get<Invoice[]>(`${this.api}/invoices`).pipe(catchError(() => of([]))),
      dashboard: this.http.get<DashboardSummaryResponse>(`${this.api}/dashboard/summary`).pipe(
        catchError(() => of<DashboardSummaryResponse>({ insights: [], salesSeries: [] }))
      ),
    }).subscribe({
      next: (res) => {
        this.orders.set(res.orders);
        this.customers.set(res.customers);
        this.products.set(res.products);
        this.warehouses.set(res.warehouses);
        this.movements.set(res.movements);
        this.quotations.set(res.quotations);
        this.invoices.set(res.invoices);
        this.insights.set(res.dashboard.insights ?? []);
        this.salesSeries.set(res.dashboard.salesSeries ?? []);
        this.netProfit.set(res.dashboard.netProfit ?? 0);
        this.profitMargin.set(res.dashboard.profitMargin ?? 0);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('خطا در ارتباط با سرور');
        this.loading.set(false);
      },
    });
  }

  getProductTotalStock(product: Product): number {
    return product.stockCentral + product.stockStore + product.stockOther;
  }

  getProductStockStatus(product: Product): StockStatus {
    const total = this.getProductTotalStock(product);
    if (total <= 0) return 'out_of_stock';
    if (total <= product.minStock) return 'low_stock';
    return 'in_stock';
  }

  addOrder(order: Omit<Order, 'id' | 'orderNumber' | 'timeline'>): void {
    this.http.post<Order>(`${this.api}/orders`, order).subscribe({
      next: (created) => this.orders.update((list) => [created, ...list]),
    });
  }

  updateOrder(id: string, patch: Partial<Order>): void {
    this.http.patch<Order>(`${this.api}/orders/${id}`, patch).subscribe({
      next: (updated) => this.orders.update((list) => list.map((o) => (o.id === id ? updated : o))),
    });
  }

  updateOrderStatus(id: string, status: OrderStatus, note = 'تغییر وضعیت سفارش'): void {
    this.http.patch<Order>(`${this.api}/orders/${id}/status`, { status, note }).subscribe({
      next: (updated) => this.orders.update((list) => list.map((o) => (o.id === id ? updated : o))),
    });
  }

  addCustomer(
    customer: Omit<Customer, 'id' | 'totalPurchases' | 'ordersCount' | 'lastPurchaseDate' | 'registrationDate'>
  ): void {
    this.http.post<Customer>(`${this.api}/customers`, customer).subscribe({
      next: (created) => this.customers.update((list) => [created, ...list]),
    });
  }

  updateCustomer(id: string, patch: Partial<Customer>): void {
    this.http.patch<Customer>(`${this.api}/customers/${id}`, patch).subscribe({
      next: (updated) => this.customers.update((list) => list.map((c) => (c.id === id ? updated : c))),
    });
  }

  deleteCustomer(id: string): void {
    this.http.delete(`${this.api}/customers/${id}`).subscribe({
      next: () => this.customers.update((list) => list.filter((c) => c.id !== id)),
    });
  }

  addCustomerNote(id: string, note: string): void {
    this.http.post<Customer>(`${this.api}/customers/${id}/notes`, { note }).subscribe({
      next: (updated) => this.customers.update((list) => list.map((c) => (c.id === id ? updated : c))),
    });
  }

  addProduct(product: Omit<Product, 'id' | 'salesCount'>): void {
    this.http.post<Product>(`${this.api}/products`, product).subscribe({
      next: (created) => this.products.update((list) => [created, ...list]),
    });
  }

  updateProduct(id: string, patch: Partial<Product>): void {
    this.http.patch<Product>(`${this.api}/products/${id}`, patch).subscribe({
      next: (updated) => this.products.update((list) => list.map((p) => (p.id === id ? updated : p))),
    });
  }

  deleteProduct(id: string): void {
    this.http.delete(`${this.api}/products/${id}`).subscribe({
      next: () => this.products.update((list) => list.filter((p) => p.id !== id)),
    });
  }

  adjustProductStock(
    productId: string,
    warehouse: 'central' | 'store' | 'other',
    delta: number,
    description: string
  ): void {
    this.http
      .post<Product>(`${this.api}/inventory/adjust`, { productId, warehouse, delta, description })
      .subscribe({
        next: (updated) => {
          this.products.update((list) => list.map((p) => (p.id === productId ? updated : p)));
          this.http.get<StockMovement[]>(`${this.api}/inventory/movements`).subscribe({
            next: (movs) => this.movements.set(movs),
          });
        },
      });
  }

  addWarehouse(warehouse: Omit<Warehouse, 'id'>): void {
    this.http.post<Warehouse>(`${this.api}/warehouses`, warehouse).subscribe({
      next: (created) => this.warehouses.update((list) => [created, ...list]),
    });
  }

  addQuotation(quotation: Omit<Quotation, 'id' | 'quotationNumber'>): void {
    this.http.post<Quotation>(`${this.api}/quotations`, quotation).subscribe({
      next: (created) => this.quotations.update((list) => [created, ...list]),
    });
  }

  deleteQuotation(id: string): void {
    this.http.delete(`${this.api}/quotations/${id}`).subscribe({
      next: () => this.quotations.update((list) => list.filter((q) => q.id !== id)),
    });
  }

  duplicateQuotation(id: string): void {
    this.http.post<Quotation>(`${this.api}/quotations/${id}/duplicate`, {}).subscribe({
      next: (created) => this.quotations.update((list) => [created, ...list]),
    });
  }

  convertQuotationToOrder(id: string): Order | null {
    this.http.post<Order>(`${this.api}/quotations/${id}/convert`, {}).subscribe({
      next: (order) => {
        this.orders.update((list) => [order, ...list]);
        this.quotations.update((list) =>
          list.map((q) => (q.id === id ? { ...q, status: 'accepted' } : q))
        );
      },
    });
    return null;
  }

  createInvoiceFromOrder(orderId: string): Invoice | null {
    this.http.post<Invoice>(`${this.api}/invoices/from-order/${orderId}`, {}).subscribe({
      next: (inv) => this.invoices.update((list) => [inv, ...list]),
    });
    return null;
  }
}
