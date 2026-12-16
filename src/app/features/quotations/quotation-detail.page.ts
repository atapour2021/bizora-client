import { Component, computed, inject, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { BizoraDataService } from '../../core/services/bizora-data.service';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { TomanPipe } from '../../shared/pipes/toman.pipe';

@Component({
  selector: 'app-quotation-detail-page',
  standalone: true,
  imports: [RouterLink, MatButtonModule, PageHeaderComponent, StatusBadgeComponent, EmptyStateComponent, TomanPipe],
  template: `
    @if (quotation(); as q) {
      <app-page-header [title]="'پیش‌فاکتور ' + q.quotationNumber" [subtitle]="q.customerName" [breadcrumb]="['بیزورا', 'پیش‌فاکتورها', q.quotationNumber]">
        <a mat-stroked-button routerLink="/quotations">بازگشت</a>
      </app-page-header>
      <div class="card">
        <div class="row"><span>وضعیت:</span><app-status-badge [status]="q.status" /></div>
        <div class="row"><span>تاریخ صدور:</span><strong>{{ q.issueDate }}</strong></div>
        <div class="row"><span>تاریخ اعتبار:</span><strong>{{ q.expiryDate }}</strong></div>
        <div class="row"><span>مبلغ نهایی:</span><strong>{{ q.totalAmount | toman }}</strong></div>
      </div>
    } @else {
      <app-empty-state title="پیش‌فاکتور یافت نشد" icon="receipt_long" />
    }
  `,
  styles: [`.card { background: var(--bizora-bg-surface); border: 1px solid var(--bizora-border-color); border-radius: var(--bizora-radius-md); padding: 16px; } .row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--bizora-border-subtle); }`],
})
export class QuotationDetailPage {
  private readonly data = inject(BizoraDataService);
  readonly id = input.required<string>();
  readonly quotation = computed(() => this.data.quotations().find((q) => q.id === this.id()));
}
