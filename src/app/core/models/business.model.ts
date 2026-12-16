export type OrderStatus =
  | 'pending_confirmation'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export type PaymentStatus = 'paid' | 'partially_paid' | 'unpaid' | 'refunded';

export type SalesChannel = 'website' | 'instagram' | 'ai_assistant' | 'in_person' | 'phone';

export type CustomerType = 'vip' | 'regular' | 'new' | 'wholesale';

export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

export type QuotationStatus = 'pending' | 'accepted' | 'rejected' | 'expired' | 'draft';

export type InvoiceStatus = 'issued' | 'paid' | 'overdue' | 'cancelled';

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  discount: number;
}

export interface OrderTimelineEvent {
  status: string;
  date: string;
  note: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  date: string;
  channel: SalesChannel;
  orderStatus: OrderStatus;
  paymentStatus: PaymentStatus;
  items: OrderItem[];
  discount: number;
  tax: number;
  shipping: number;
  totalAmount: number;
  notes?: string;
  timeline: OrderTimelineEvent[];
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  company?: string;
  address?: string;
  type: CustomerType;
  status: 'active' | 'inactive';
  totalPurchases: number;
  ordersCount: number;
  lastPurchaseDate: string;
  registrationDate: string;
  notes: string[];
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  description: string;
  purchasePrice: number;
  sellingPrice: number;
  minStock: number;
  stockCentral: number;
  stockStore: number;
  stockOther: number;
  active: boolean;
  imageUrl: string;
  salesCount: number;
}

export interface StockMovement {
  id: string;
  productId: string;
  productName: string;
  type: 'in' | 'out' | 'transfer' | 'adjustment';
  quantity: number;
  sourceWarehouse: string;
  destinationWarehouse: string;
  date: string;
  user: string;
  description: string;
}

export interface Warehouse {
  id: string;
  name: string;
  location: string;
  manager: string;
  capacityPercent: number;
}

export interface QuotationItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  discountPercent: number;
}

export interface Quotation {
  id: string;
  quotationNumber: string;
  customerId: string;
  customerName: string;
  issueDate: string;
  expiryDate: string;
  status: QuotationStatus;
  items: QuotationItem[];
  taxPercent: number;
  shippingCost: number;
  totalAmount: number;
  description?: string;
  terms?: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  orderId?: string;
  customerName: string;
  issueDate: string;
  dueDate: string;
  amount: number;
  status: InvoiceStatus;
  paymentStatus: PaymentStatus;
}

export interface AiInsight {
  id: string;
  title: string;
  description: string;
  severity: 'info' | 'warning' | 'success' | 'danger';
  actionLabel: string;
  actionRoute: string;
  icon: string;
}
