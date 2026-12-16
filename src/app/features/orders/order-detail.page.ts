import { Component, computed, inject, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RouterLink } from '@angular/router';
import { OrderStatus } from '../../core/models/business.model';
import { BizoraDataService } from '../../core/services/bizora-data.service';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { TomanPipe } from '../../shared/pipes/toman.pipe';

@Component({
  selector: 'app-order-detail-page',
  standalone: true,
  imports: [RouterLink, MatButtonModule, MatIconModule, MatSelectModule, PageHeaderComponent, StatusBadgeComponent, EmptyStateComponent, TomanPipe],
  template: `
    @if (order(); as o) {
      <app-page-header
        [title]="'جزئیات سفارش ' + o.orderNumber"
        [subtitle]="o.customerName + ' • ' + o.date"
        [breadcrumb]="['بیزورا', 'سفارش‌ها', o.orderNumber]"
      >
        <a mat-stroked-button routerLink="/orders">بازگشت</a>
        <a mat-flat-button color="primary" [routerLink]="['/orders', o.id, 'edit']">ویرایش سفارش</a>
      </app-page-header>

      <div class="detail-grid">
        <div class="card">
          <h3>اقلام سفارش</h3>
          @for (item of o.items; track item.productId) {
            <div class="item-row">
              <div>
                <strong>{{ item.productName }}</strong>
                <span class="sub">{{ item.quantity }} عدد × {{ item.unitPrice | toman }}</span>
              </div>
              <strong>{{ (item.quantity * item.unitPrice - item.discount) | toman }}</strong>
            </div>
          }
          <div class="summary-line"><span>تخفیف:</span><span>{{ o.discount | toman }}</span></div>
          <div class="summary-line"><span>حمل‌ونقل:</span><span>{{ o.shipping | toman }}</span></div>
          <div class="summary-line total"><span>مبلغ نهایی:</span><span>{{ o.totalAmount | toman }}</span></div>
        </div>

        <div class="card">
          <h3>وضعیت و تاریخچه</h3>
          <div class="status-row">
            <app-status-badge [status]="o.orderStatus" />
            <app-status-badge [status]="o.paymentStatus" />
          </div>
          <mat-select [value]="o.orderStatus" (selectionChange)="onStatusChange(o.id, $event.value)" class="status-select">
            <mat-option value="pending_confirmation">در انتظار تایید</mat-option>
            <mat-option value="processing">در حال پردازش</mat-option>
            <mat-option value="shipped">ارسال شده</mat-option>
            <mat-option value="delivered">تحویل شده</mat-option>
            <mat-option value="cancelled">لغو شده</mat-option>
          </mat-select>
          <div class="timeline">
            @for (ev of o.timeline; track $index) {
              <div class="tl-item">
                <strong>{{ ev.status }}</strong>
                <span class="sub">{{ ev.date }} — {{ ev.note }}</span>
              </div>
            }
          </div>
        </div>
      </div>
    } @else {
      <app-empty-state title="سفارش یافت نشد" icon="error_outline" actionLabel="بازگشت به سفارش‌ها" />
    }
  `,
  styles: [`
    .detail-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 16px; @media (max-width: 900px) { grid-template-columns: 1fr; } }
    .card { background: var(--bizora-bg-surface); border: 1px solid var(--bizora-border-color); border-radius: var(--bizora-radius-md); padding: 16px; h3 { margin: 0 0 12px; font-size: 0.95rem; } }
    .item-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--bizora-border-subtle); }
    .sub { display: block; font-size: 0.76rem; color: var(--bizora-text-secondary); }
    .summary-line { display: flex; justify-content: space-between; margin-top: 8px; font-size: 0.85rem; &.total { font-weight: 700; font-size: 1rem; color: var(--bizora-primary); } }
    .status-row { display: flex; gap: 8px; margin-bottom: 12px; }
    .status-select { width: 100%; margin-bottom: 16px; }
    .tl-item { padding: 8px 0; border-bottom: 1px solid var(--bizora-border-subtle); strong { font-size: 0.84rem; } }
  `],
})
export class OrderDetailPage {
  private readonly data = inject(BizoraDataService);
  private readonly snackBar = inject(MatSnackBar);
  readonly id = input.required<string>();
  readonly order = computed(() => this.data.orders().find((o) => o.id === this.id()));

  onStatusChange(id: string, status: OrderStatus): void {
    this.data.updateOrderStatus(id, status);
    this.snackBar.open('وضعیت سفارش تغییر کرد.', 'بستن', { duration: 2000 });
  }
}
