# Business models

[Documentation index](../../../README.md)

- **Kind**: model
- **Source**: [`src/app/core/models/business.model.ts`](../../../../../src/app/core/models/business.model.ts) (151 lines)

## Purpose

Frontend TypeScript interfaces and unions for business entities: OrderStatus, PaymentStatus, SalesChannel, CustomerType, StockStatus, QuotationStatus, InvoiceStatus, Order/OrderItem/OrderTimelineEvent, Customer, Product, StockMovement, Warehouse, Quotation/QuotationItem, Invoice, and AiInsight.

## Notes

- `CustomerType` lacks the backend `inactive` value.
- `Invoice` lacks backend fields `paidAmount`, `items`, and `payments`.
- `QuotationStatus` and `InvoiceStatus` in the UI include fewer states than some backend flows (see source unions).

## Structure

**Interface `OrderItem`**

| Field | Type | Optional |
|---|---|---|
| `productId` | `string` | no |
| `productName` | `string` | no |
| `quantity` | `number` | no |
| `unitPrice` | `number` | no |
| `discount` | `number` | no |

**Interface `OrderTimelineEvent`**

| Field | Type | Optional |
|---|---|---|
| `status` | `string` | no |
| `date` | `string` | no |
| `note` | `string` | no |

**Interface `Order`**

| Field | Type | Optional |
|---|---|---|
| `id` | `string` | no |
| `orderNumber` | `string` | no |
| `customerId` | `string` | no |
| `customerName` | `string` | no |
| `date` | `string` | no |
| `channel` | `SalesChannel` | no |
| `orderStatus` | `OrderStatus` | no |
| `paymentStatus` | `PaymentStatus` | no |
| `items` | `OrderItem[]` | no |
| `discount` | `number` | no |
| `tax` | `number` | no |
| `shipping` | `number` | no |
| `totalAmount` | `number` | no |
| `notes` | `string` | yes |
| `timeline` | `OrderTimelineEvent[]` | no |

**Interface `Customer`**

| Field | Type | Optional |
|---|---|---|
| `id` | `string` | no |
| `name` | `string` | no |
| `phone` | `string` | no |
| `email` | `string` | no |
| `company` | `string` | yes |
| `address` | `string` | yes |
| `type` | `CustomerType` | no |
| `status` | `'active' \| 'inactive'` | no |
| `totalPurchases` | `number` | no |
| `ordersCount` | `number` | no |
| `lastPurchaseDate` | `string` | no |
| `registrationDate` | `string` | no |
| `notes` | `string[]` | no |

**Interface `Product`**

| Field | Type | Optional |
|---|---|---|
| `id` | `string` | no |
| `name` | `string` | no |
| `sku` | `string` | no |
| `category` | `string` | no |
| `description` | `string` | no |
| `purchasePrice` | `number` | no |
| `sellingPrice` | `number` | no |
| `minStock` | `number` | no |
| `stockCentral` | `number` | no |
| `stockStore` | `number` | no |
| `stockOther` | `number` | no |
| `active` | `boolean` | no |
| `imageUrl` | `string` | no |
| `salesCount` | `number` | no |

**Interface `StockMovement`**

| Field | Type | Optional |
|---|---|---|
| `id` | `string` | no |
| `productId` | `string` | no |
| `productName` | `string` | no |
| `type` | `'in' \| 'out' \| 'transfer' \| 'adjustment'` | no |
| `quantity` | `number` | no |
| `sourceWarehouse` | `string` | no |
| `destinationWarehouse` | `string` | no |
| `date` | `string` | no |
| `user` | `string` | no |
| `description` | `string` | no |

**Interface `Warehouse`**

| Field | Type | Optional |
|---|---|---|
| `id` | `string` | no |
| `name` | `string` | no |
| `location` | `string` | no |
| `manager` | `string` | no |
| `capacityPercent` | `number` | no |

**Interface `QuotationItem`**

| Field | Type | Optional |
|---|---|---|
| `productId` | `string` | no |
| `productName` | `string` | no |
| `quantity` | `number` | no |
| `unitPrice` | `number` | no |
| `discountPercent` | `number` | no |

**Interface `Quotation`**

| Field | Type | Optional |
|---|---|---|
| `id` | `string` | no |
| `quotationNumber` | `string` | no |
| `customerId` | `string` | no |
| `customerName` | `string` | no |
| `issueDate` | `string` | no |
| `expiryDate` | `string` | no |
| `status` | `QuotationStatus` | no |
| `items` | `QuotationItem[]` | no |
| `taxPercent` | `number` | no |
| `shippingCost` | `number` | no |
| `totalAmount` | `number` | no |
| `description` | `string` | yes |
| `terms` | `string` | yes |

**Interface `Invoice`**

| Field | Type | Optional |
|---|---|---|
| `id` | `string` | no |
| `invoiceNumber` | `string` | no |
| `orderId` | `string` | yes |
| `customerName` | `string` | no |
| `issueDate` | `string` | no |
| `dueDate` | `string` | no |
| `amount` | `number` | no |
| `status` | `InvoiceStatus` | no |
| `paymentStatus` | `PaymentStatus` | no |

**Interface `AiInsight`**

| Field | Type | Optional |
|---|---|---|
| `id` | `string` | no |
| `title` | `string` | no |
| `description` | `string` | no |
| `severity` | `'info' \| 'warning' \| 'success' \| 'danger'` | no |
| `actionLabel` | `string` | no |
| `actionRoute` | `string` | no |
| `icon` | `string` | no |

**Type `OrderStatus`**: `export type OrderStatus = \| 'pending_confirmation' \| 'processing' \| 'shipped' \| 'delivered' \| 'cancelled';`

**Type `PaymentStatus`**: `export type PaymentStatus = 'paid' \| 'partially_paid' \| 'unpaid' \| 'refunded';`

**Type `SalesChannel`**: `export type SalesChannel = 'website' \| 'instagram' \| 'ai_assistant' \| 'in_person' \| 'phone';`

**Type `CustomerType`**: `export type CustomerType = 'vip' \| 'regular' \| 'new' \| 'wholesale';`

**Type `StockStatus`**: `export type StockStatus = 'in_stock' \| 'low_stock' \| 'out_of_stock';`

**Type `QuotationStatus`**: `export type QuotationStatus = 'pending' \| 'accepted' \| 'rejected' \| 'expired' \| 'draft';`

**Type `InvoiceStatus`**: `export type InvoiceStatus = 'issued' \| 'paid' \| 'overdue' \| 'cancelled';`

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
