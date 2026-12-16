import { Injectable, computed, effect, signal } from '@angular/core';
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

interface BizoraStoreState {
  orders: Order[];
  customers: Customer[];
  products: Product[];
  warehouses: Warehouse[];
  movements: StockMovement[];
  quotations: Quotation[];
  invoices: Invoice[];
}

const STORAGE_KEY = 'bizora-app-state-v1';

@Injectable({ providedIn: 'root' })
export class BizoraDataService {
  private readonly initialState = this.loadState();

  readonly orders = signal<Order[]>(this.initialState.orders);
  readonly customers = signal<Customer[]>(this.initialState.customers);
  readonly products = signal<Product[]>(this.initialState.products);
  readonly warehouses = signal<Warehouse[]>(this.initialState.warehouses);
  readonly movements = signal<StockMovement[]>(this.initialState.movements);
  readonly quotations = signal<Quotation[]>(this.initialState.quotations);
  readonly invoices = signal<Invoice[]>(this.initialState.invoices);

  readonly insights = signal<AiInsight[]>([
    {
      id: 'ins-1',
      title: 'رشد ۱۸٪ فروش در این ماه',
      description: 'بیشترین رشد در دسته کالای دیجیتال و از کانال اینستاگرام ثبت شده است.',
      severity: 'success',
      actionLabel: 'مشاهده تحلیل',
      actionRoute: '/analytics',
      icon: 'trending_up',
    },
    {
      id: 'ins-2',
      title: 'موجودی ۳ محصول در آستانه اتمام',
      description: 'با سرعت فروش فعلی، موجودی هدفون بی‌سیم و ساعت هوشمند تا ۵ روز دیگر تمام می‌شود.',
      severity: 'warning',
      actionLabel: 'مدیریت انبار',
      actionRoute: '/inventory',
      icon: 'inventory_2',
    },
    {
      id: 'ins-3',
      title: 'مشتریان نیازمند پیگیری',
      description: '۴ مشتری VIP بیش از ۴۵ روز است که خرید جدیدی ثبت نکرده‌اند.',
      severity: 'info',
      actionLabel: 'مشاهده مشتریان',
      actionRoute: '/customers',
      icon: 'person_search',
    },
  ]);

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
    effect(() => {
      const state: BizoraStoreState = {
        orders: this.orders(),
        customers: this.customers(),
        products: this.products(),
        warehouses: this.warehouses(),
        movements: this.movements(),
        quotations: this.quotations(),
        invoices: this.invoices(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    });
  }

  getProductTotalStock(product: Product): number {
    return product.stockCentral + product.stockStore + product.stockOther;
  }

  getProductStockStatus(product: Product): StockStatus {
    const total = this.getProductTotalStock(product);
    if (total <= 0) {
      return 'out_of_stock';
    }
    if (total <= product.minStock) {
      return 'low_stock';
    }
    return 'in_stock';
  }

  addOrder(order: Omit<Order, 'id' | 'orderNumber' | 'timeline'>): Order {
    const newOrder: Order = {
      ...order,
      id: `ord-${Date.now()}`,
      orderNumber: `ORD-${Math.floor(4800 + Math.random() * 500)}`,
      timeline: [
        {
          status: 'ثبت سفارش',
          date: order.date,
          note: 'سفارش جدید ثبت شد.',
        },
      ],
    };
    this.orders.update((list) => [newOrder, ...list]);
    return newOrder;
  }

  updateOrder(id: string, patch: Partial<Order>): void {
    this.orders.update((list) => list.map((o) => (o.id === id ? { ...o, ...patch } : o)));
  }

  updateOrderStatus(id: string, status: OrderStatus, note = 'تغییر وضعیت سفارش'): void {
    this.orders.update((list) =>
      list.map((o) =>
        o.id === id
          ? {
              ...o,
              orderStatus: status,
              timeline: [
                ...o.timeline,
                { status, date: '۱۴۰۵/۰۹/۲۵', note },
              ],
            }
          : o
      )
    );
  }

  addCustomer(customer: Omit<Customer, 'id' | 'totalPurchases' | 'ordersCount' | 'lastPurchaseDate' | 'registrationDate'>): Customer {
    const created: Customer = {
      ...customer,
      id: `cust-${Date.now()}`,
      totalPurchases: 0,
      ordersCount: 0,
      lastPurchaseDate: '-',
      registrationDate: '۱۴۰۵/۰۹/۲۵',
    };
    this.customers.update((list) => [created, ...list]);
    return created;
  }

  updateCustomer(id: string, patch: Partial<Customer>): void {
    this.customers.update((list) => list.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  }

  deleteCustomer(id: string): void {
    this.customers.update((list) => list.filter((c) => c.id !== id));
  }

  addCustomerNote(id: string, note: string): void {
    this.customers.update((list) =>
      list.map((c) => (c.id === id ? { ...c, notes: [note, ...c.notes] } : c))
    );
  }

  addProduct(product: Omit<Product, 'id' | 'salesCount'>): Product {
    const created: Product = {
      ...product,
      id: `prod-${Date.now()}`,
      salesCount: 0,
    };
    this.products.update((list) => [created, ...list]);
    return created;
  }

  updateProduct(id: string, patch: Partial<Product>): void {
    this.products.update((list) => list.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }

  deleteProduct(id: string): void {
    this.products.update((list) => list.filter((p) => p.id !== id));
  }

  adjustProductStock(productId: string, warehouse: 'central' | 'store' | 'other', delta: number, description: string): void {
    const product = this.products().find((p) => p.id === productId);
    if (!product) {
      return;
    }
    this.products.update((list) =>
      list.map((p) => {
        if (p.id !== productId) return p;
        return {
          ...p,
          stockCentral: warehouse === 'central' ? Math.max(0, p.stockCentral + delta) : p.stockCentral,
          stockStore: warehouse === 'store' ? Math.max(0, p.stockStore + delta) : p.stockStore,
          stockOther: warehouse === 'other' ? Math.max(0, p.stockOther + delta) : p.stockOther,
        };
      })
    );
    const movement: StockMovement = {
      id: `mov-${Date.now()}`,
      productId,
      productName: product.name,
      type: delta >= 0 ? 'in' : 'out',
      quantity: Math.abs(delta),
      sourceWarehouse: warehouse === 'central' ? 'انبار مرکزی' : warehouse === 'store' ? 'انبار فروشگاه' : 'انبار غرب',
      destinationWarehouse: '-',
      date: '۱۴۰۵/۰۹/۲۵',
      user: 'سارا محمدی',
      description,
    };
    this.movements.update((list) => [movement, ...list]);
  }

  addWarehouse(warehouse: Omit<Warehouse, 'id'>): void {
    this.warehouses.update((list) => [{ ...warehouse, id: `wh-${Date.now()}` }, ...list]);
  }

  addQuotation(quotation: Omit<Quotation, 'id' | 'quotationNumber'>): Quotation {
    const created: Quotation = {
      ...quotation,
      id: `qt-${Date.now()}`,
      quotationNumber: `QT-${Math.floor(1200 + Math.random() * 500)}`,
    };
    this.quotations.update((list) => [created, ...list]);
    return created;
  }

  deleteQuotation(id: string): void {
    this.quotations.update((list) => list.filter((q) => q.id !== id));
  }

  duplicateQuotation(id: string): void {
    const found = this.quotations().find((q) => q.id === id);
    if (!found) return;
    this.addQuotation({
      ...found,
      status: 'draft',
      issueDate: '۱۴۰۵/۰۹/۲۵',
    });
  }

  convertQuotationToOrder(id: string): Order | null {
    const qt = this.quotations().find((q) => q.id === id);
    if (!qt) return null;
    const order = this.addOrder({
      customerId: qt.customerId,
      customerName: qt.customerName,
      date: '۱۴۰۵/۰۹/۲۵',
      channel: 'ai_assistant',
      orderStatus: 'pending_confirmation',
      paymentStatus: 'unpaid',
      items: qt.items.map((item) => ({
        productId: item.productId,
        productName: item.productName,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        discount: Math.round((item.unitPrice * item.quantity * item.discountPercent) / 100),
      })),
      discount: 0,
      tax: Math.round((qt.totalAmount * qt.taxPercent) / 100),
      shipping: qt.shippingCost,
      totalAmount: qt.totalAmount,
      notes: `تبدیل شده از پیش‌فاکتور ${qt.quotationNumber}`,
    });
    this.quotations.update((list) =>
      list.map((q) => (q.id === id ? { ...q, status: 'accepted' } : q))
    );
    return order;
  }

  createInvoiceFromOrder(orderId: string): Invoice | null {
    const order = this.orders().find((o) => o.id === orderId);
    if (!order) return null;
    const inv: Invoice = {
      id: `inv-${Date.now()}`,
      invoiceNumber: `INV-${Math.floor(9000 + Math.random() * 900)}`,
      orderId: order.id,
      customerName: order.customerName,
      issueDate: '۱۴۰۵/۰۹/۲۵',
      dueDate: '۱۴۰۵/۱۰/۰۵',
      amount: order.totalAmount,
      status: order.paymentStatus === 'paid' ? 'paid' : 'issued',
      paymentStatus: order.paymentStatus,
    };
    this.invoices.update((list) => [inv, ...list]);
    return inv;
  }

  private loadState(): BizoraStoreState {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw) as BizoraStoreState;
      }
    } catch {
      // Fallback to default seed data
    }
    return this.getDefaultSeedState();
  }

  private getDefaultSeedState(): BizoraStoreState {
    const customers: Customer[] = [
      {
        id: 'cust-1',
        name: 'شرکت فناوری آرتا',
        phone: '09123456789',
        email: 'info@artatech.ir',
        company: 'فناوری آرتا',
        address: 'تهران، خیابان ولیعصر، پلاک ۱۲۴',
        type: 'vip',
        status: 'active',
        totalPurchases: 185000000,
        ordersCount: 14,
        lastPurchaseDate: '۱۴۰۵/۰۹/۲۳',
        registrationDate: '۱۴۰۴/۰۲/۱۰',
        notes: ['مشتری وفادار با خرید ماهانه منظم'],
      },
      {
        id: 'cust-2',
        name: 'مهرداد کریمی',
        phone: '09127654321',
        email: 'm.karimi@gmail.com',
        type: 'regular',
        status: 'active',
        totalPurchases: 42500000,
        ordersCount: 5,
        lastPurchaseDate: '۱۴۰۵/۰۹/۲۰',
        registrationDate: '۱۴۰۴/۰۶/۱۵',
        notes: [],
      },
      {
        id: 'cust-3',
        name: 'فروشگاه آنلاین نوین',
        phone: '09351112233',
        email: 'sales@novinstore.ir',
        company: 'نوین تجارت',
        type: 'wholesale',
        status: 'active',
        totalPurchases: 312000000,
        ordersCount: 22,
        lastPurchaseDate: '۱۴۰۵/۰۹/۲۴',
        registrationDate: '۱۴۰۳/۱۱/۰۱',
        notes: ['تخفیف ۵٪ همکاری عمده'],
      },
      {
        id: 'cust-4',
        name: 'نگار حسینی',
        phone: '09198887766',
        email: 'negar.h@yahoo.com',
        type: 'new',
        status: 'active',
        totalPurchases: 12800000,
        ordersCount: 1,
        lastPurchaseDate: '۱۴۰۵/۰۹/۲۵',
        registrationDate: '۱۴۰۵/۰۹/۲۵',
        notes: [],
      },
    ];

    const products: Product[] = [
      {
        id: 'prod-1',
        name: 'لپ‌تاپ مهندسی Pro 15',
        sku: 'LP-1501',
        category: 'لپ‌تاپ و کامپیوتر',
        description: 'لپ‌تاپ حرفه‌ای با پردازنده نسل جدید و ۱۶ گیگابایت رم',
        purchasePrice: 48000000,
        sellingPrice: 56500000,
        minStock: 5,
        stockCentral: 12,
        stockStore: 4,
        stockOther: 2,
        active: true,
        imageUrl: 'assets/icon/favicon.png',
        salesCount: 48,
      },
      {
        id: 'prod-2',
        name: 'هدفون بی‌سیم نویزکنسلینگ',
        sku: 'HD-204',
        category: 'لوازم جانبی',
        description: 'هدفون با حذف نویز فعال و باتری ۳۰ ساعته',
        purchasePrice: 4200000,
        sellingPrice: 5900000,
        minStock: 10,
        stockCentral: 3,
        stockStore: 2,
        stockOther: 0,
        active: true,
        imageUrl: 'assets/icon/favicon.png',
        salesCount: 134,
      },
      {
        id: 'prod-3',
        name: 'ساعت هوشمند سری ۹',
        sku: 'SW-900',
        category: 'گجت پوشیدنی',
        description: 'ساعت هوشمند ضدآب با سنسور سلامت',
        purchasePrice: 9500000,
        sellingPrice: 12800000,
        minStock: 8,
        stockCentral: 4,
        stockStore: 1,
        stockOther: 0,
        active: true,
        imageUrl: 'assets/icon/favicon.png',
        salesCount: 89,
      },
      {
        id: 'prod-4',
        name: 'کیبورد مکانیکال بی‌سیم',
        sku: 'KB-310',
        category: 'لوازم جانبی',
        description: 'کیبورد مکانیکال با نورپردازی RGB و اتصال بلوتوث',
        purchasePrice: 2800000,
        sellingPrice: 3950000,
        minStock: 6,
        stockCentral: 0,
        stockStore: 0,
        stockOther: 0,
        active: true,
        imageUrl: 'assets/icon/favicon.png',
        salesCount: 64,
      },
    ];

    const orders: Order[] = [
      {
        id: 'ord-1',
        orderNumber: 'ORD-4821',
        customerId: 'cust-1',
        customerName: 'شرکت فناوری آرتا',
        date: '۱۴۰۵/۰۹/۲۵',
        channel: 'website',
        orderStatus: 'delivered',
        paymentStatus: 'paid',
        items: [
          {
            productId: 'prod-1',
            productName: 'لپ‌تاپ مهندسی Pro 15',
            quantity: 2,
            unitPrice: 56500000,
            discount: 3000000,
          },
        ],
        discount: 3000000,
        tax: 0,
        shipping: 0,
        totalAmount: 110000000,
        timeline: [{ status: 'تحویل شده', date: '۱۴۰۵/۰۹/۲۵', note: 'تحویل به مشتری' }],
      },
      {
        id: 'ord-2',
        orderNumber: 'ORD-4820',
        customerId: 'cust-2',
        customerName: 'مهرداد کریمی',
        date: '۱۴۰۵/۰۹/۲۴',
        channel: 'instagram',
        orderStatus: 'processing',
        paymentStatus: 'paid',
        items: [
          {
            productId: 'prod-2',
            productName: 'هدفون بی‌سیم نویزکنسلینگ',
            quantity: 2,
            unitPrice: 5900000,
            discount: 0,
          },
        ],
        discount: 0,
        tax: 0,
        shipping: 150000,
        totalAmount: 11950000,
        timeline: [{ status: 'در حال پردازش', date: '۱۴۰۵/۰۹/۲۴', note: 'در حال بسته‌بندی' }],
      },
      {
        id: 'ord-3',
        orderNumber: 'ORD-4819',
        customerId: 'cust-4',
        customerName: 'نگار حسینی',
        date: '۱۴۰۵/۰۹/۲۳',
        channel: 'ai_assistant',
        orderStatus: 'pending_confirmation',
        paymentStatus: 'unpaid',
        items: [
          {
            productId: 'prod-3',
            productName: 'ساعت هوشمند سری ۹',
            quantity: 1,
            unitPrice: 12800000,
            discount: 0,
          },
        ],
        discount: 0,
        tax: 0,
        shipping: 0,
        totalAmount: 12800000,
        timeline: [{ status: 'در انتظار تایید', date: '۱۴۰۵/۰۹/۲۳', note: 'ثبت توسط دستیار هوشمند' }],
      },
    ];

    const warehouses: Warehouse[] = [
      { id: 'wh-1', name: 'انبار مرکزی', location: 'تهران، جاده مخصوص', manager: 'رضا احمدی', capacityPercent: 72 },
      { id: 'wh-2', name: 'انبار فروشگاه', location: 'تهران، خیابان ولیعصر', manager: 'سارا محمدی', capacityPercent: 54 },
      { id: 'wh-3', name: 'انبار غرب', location: 'کرج، منطقه ویژه', manager: 'امیرحسین نادری', capacityPercent: 35 },
    ];

    const movements: StockMovement[] = [
      {
        id: 'mov-1',
        productId: 'prod-1',
        productName: 'لپ‌تاپ مهندسی Pro 15',
        type: 'in',
        quantity: 10,
        sourceWarehouse: 'تأمین‌کننده',
        destinationWarehouse: 'انبار مرکزی',
        date: '۱۴۰۵/۰۹/۲۰',
        user: 'رضا احمدی',
        description: 'ورود محموله جدید',
      },
      {
        id: 'mov-2',
        productId: 'prod-2',
        productName: 'هدفون بی‌سیم نویزکنسلینگ',
        type: 'transfer',
        quantity: 5,
        sourceWarehouse: 'انبار مرکزی',
        destinationWarehouse: 'انبار فروشگاه',
        date: '۱۴۰۵/۰۹/۲۲',
        user: 'سارا محمدی',
        description: 'تأمین موجودی ویترین فروشگاه',
      },
    ];

    const quotations: Quotation[] = [
      {
        id: 'qt-1',
        quotationNumber: 'QT-1240',
        customerId: 'cust-3',
        customerName: 'فروشگاه آنلاین نوین',
        issueDate: '۱۴۰۵/۰۹/۲۲',
        expiryDate: '۱۴۰۵/۱۰/۰۲',
        status: 'pending',
        items: [
          {
            productId: 'prod-1',
            productName: 'لپ‌تاپ مهندسی Pro 15',
            quantity: 5,
            unitPrice: 56500000,
            discountPercent: 5,
          },
        ],
        taxPercent: 10,
        shippingCost: 0,
        totalAmount: 295212500,
        description: 'پیشنهاد فروش ویژه همکاری',
        terms: 'اعتبار پیش‌فاکتور ۱۰ روز کاری است.',
      },
    ];

    const invoices: Invoice[] = [
      {
        id: 'inv-1',
        invoiceNumber: 'INV-9041',
        orderId: 'ord-1',
        customerName: 'شرکت فناوری آرتا',
        issueDate: '۱۴۰۵/۰۹/۲۵',
        dueDate: '۱۴۰۵/۱۰/۰۵',
        amount: 110000000,
        status: 'paid',
        paymentStatus: 'paid',
      },
    ];

    return {
      orders,
      customers,
      products,
      warehouses,
      movements,
      quotations,
      invoices,
    };
  }
}
