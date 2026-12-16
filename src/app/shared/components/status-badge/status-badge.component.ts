import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  template: `<span class="status-pill" [class]="tone()">{{ label() }}</span>`,
  styles: [`
    .status-pill {
      display: inline-flex;
      align-items: center;
      padding: 3px 10px;
      border-radius: 999px;
      font-size: 0.74rem;
      font-weight: 600;
      white-space: nowrap;
      &.success { background: rgba(16, 185, 129, 0.14); color: #10b981; }
      &.warning { background: rgba(245, 158, 11, 0.14); color: #f59e0b; }
      &.danger { background: rgba(239, 68, 68, 0.14); color: #ef4444; }
      &.info { background: rgba(59, 130, 246, 0.14); color: #3b82f6; }
      &.neutral { background: var(--bizora-bg-subtle); color: var(--bizora-text-secondary); }
    }
  `],
})
export class StatusBadgeComponent {
  readonly status = input.required<string>();

  private readonly statusMap: Record<string, { label: string; tone: string }> = {
    delivered: { label: 'تحویل شده', tone: 'success' },
    paid: { label: 'پرداخت شده', tone: 'success' },
    accepted: { label: 'تایید شده', tone: 'success' },
    in_stock: { label: 'موجود', tone: 'success' },
    active: { label: 'فعال', tone: 'success' },
    issued: { label: 'صادر شده', tone: 'info' },
    processing: { label: 'در حال پردازش', tone: 'info' },
    shipped: { label: 'ارسال شده', tone: 'info' },
    pending_confirmation: { label: 'در انتظار تایید', tone: 'warning' },
    pending: { label: 'در انتظار', tone: 'warning' },
    partially_paid: { label: 'پرداخت جزئی', tone: 'warning' },
    low_stock: { label: 'کمبود موجودی', tone: 'warning' },
    unpaid: { label: 'پرداخت نشده', tone: 'danger' },
    cancelled: { label: 'لغو شده', tone: 'danger' },
    rejected: { label: 'رد شده', tone: 'danger' },
    out_of_stock: { label: 'ناموجود', tone: 'danger' },
    overdue: { label: 'سررسید گذشته', tone: 'danger' },
    refunded: { label: 'مسترد شده', tone: 'neutral' },
    expired: { label: 'منقضی شده', tone: 'neutral' },
    draft: { label: 'پیش‌نویس', tone: 'neutral' },
    inactive: { label: 'غیرفعال', tone: 'neutral' },
  };

  readonly label = computed(() => this.statusMap[this.status()]?.label ?? this.status());
  readonly tone = computed(() => this.statusMap[this.status()]?.tone ?? 'neutral');
}
