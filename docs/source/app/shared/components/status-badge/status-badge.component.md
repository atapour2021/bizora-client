# StatusBadgeComponent

[Documentation index](../../../../README.md)

- **Kind**: component
- **Source**: [`src/app/shared/components/status-badge/status-badge.component.ts`](../../../../../../src/app/shared/components/status-badge/status-badge.component.ts) (54 lines)

## Purpose

Renders a colored badge from a `status` input. Maps known status codes (about 20 order, payment, quotation, invoice, customer, stock, and subscription states) to Persian labels and tones (success/info/warning/danger/neutral); unknown codes are shown raw in neutral style.

## Notes

- Stock statuses use client values out_of_stock/low_stock/in_stock; some raw English movement types appear outside this component.

## Structure

## Class `StatusBadgeComponent`

Source line 3 in `src/app/shared/components/status-badge/status-badge.component.ts` (54 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-status-badge` |
| standalone | `true` |
| template | inline (1 lines) |

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `status` | `` |  | `input.required<string>()` |
| `statusMap` | `Record<string, { label: string; tone: string }>` |  | `{ delivered: { label: 'تحویل شده', tone: 'success' }, paid: { label: 'پرداخت شده', tone: 'success' }, accepted: { label: 'تایید شده', tone: 'success' }, in_stock: { label: 'موجود', tone: 'success' }, active: { label: 'فعال', tone: 'success' }, issued: { label: 'صادر شده', tone: 'info' }, processing: { label: 'در حال پردازش', tone: 'info' }, shipped: { label: 'ارسال شده', tone: 'info' }, pending_confirmation: { label: 'در انتظار تایید', tone: 'warning' }, pending: { label: 'در انتظار', tone: 'warning' }, partially_paid: { label: 'پرداخت جزئی', tone: 'warning' }, low_stock: { label: 'کمبود موجودی', tone: 'warning' }, unpaid: { label: 'پرداخت نشده', tone: 'danger' }, cancelled: { label: 'لغو شده', tone: 'danger' }, rejected: { label: 'رد شده', tone: 'danger' }, out_of_stock: { label: 'ناموجود', tone: 'danger' }, overdue: { label: 'سررسید گذشته', tone: 'danger' }, refunded: { label: 'مسترد شده', tone: 'neutral' }, expired: { label: 'منقضی شده', tone: 'neutral' }, draft: { label: 'پیش‌نویس', tone: 'neutral' }, inactive: { label: 'غیرفعال', tone: 'neutral' }, }` |
| `label` | `` |  | `computed(() => this.statusMap[this.status()]?.label ?? this.status())` |
| `tone` | `` |  | `computed(() => this.statusMap[this.status()]?.tone ?? 'neutral')` |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
