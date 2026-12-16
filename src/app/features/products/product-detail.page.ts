import { Component, computed, inject, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { BizoraDataService } from '../../core/services/bizora-data.service';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { TomanPipe } from '../../shared/pipes/toman.pipe';

@Component({
  selector: 'app-product-detail-page',
  standalone: true,
  imports: [RouterLink, MatButtonModule, PageHeaderComponent, StatusBadgeComponent, EmptyStateComponent, TomanPipe],
  template: `
    @if (product(); as p) {
      <app-page-header [title]="p.name" [subtitle]="'کد: ' + p.sku + ' • ' + p.category" [breadcrumb]="['بیزورا', 'محصولات', p.name]">
        <a mat-stroked-button routerLink="/products">بازگشت</a>
        <a mat-flat-button color="primary" [routerLink]="['/products', p.id, 'edit']">ویرایش محصول</a>
      </app-page-header>
      <div class="detail-grid">
        <div class="card">
          <h3>اطلاعات قیمت و سود</h3>
          <p><strong>قیمت خرید:</strong> {{ p.purchasePrice | toman }}</p>
          <p><strong>قیمت فروش:</strong> {{ p.sellingPrice | toman }}</p>
          <p><strong>حاشیه سود:</strong> {{ profitMargin() }}٪</p>
          <p><strong>تعداد فروش:</strong> {{ p.salesCount }}</p>
          <app-status-badge [status]="data.getProductStockStatus(p)" />
        </div>
        <div class="card">
          <h3>موجودی به تفکیک انبار</h3>
          <p><strong>انبار مرکزی:</strong> {{ p.stockCentral }}</p>
          <p><strong>انبار فروشگاه:</strong> {{ p.stockStore }}</p>
          <p><strong>سایر انبارها:</strong> {{ p.stockOther }}</p>
          <p><strong>حداقل موجودی مجاز:</strong> {{ p.minStock }}</p>
        </div>
      </div>
    } @else {
      <app-empty-state title="محصول یافت نشد" icon="inventory_2" />
    }
  `,
  styles: [`
    .detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; @media (max-width: 900px) { grid-template-columns: 1fr; } }
    .card { background: var(--bizora-bg-surface); border: 1px solid var(--bizora-border-color); border-radius: var(--bizora-radius-md); padding: 16px; h3 { margin: 0 0 12px; font-size: 0.95rem; } }
  `],
})
export class ProductDetailPage {
  readonly data = inject(BizoraDataService);
  readonly id = input.required<string>();
  readonly product = computed(() => this.data.products().find((p) => p.id === this.id()));
  readonly profitMargin = computed(() => {
    const p = this.product();
    if (!p || p.sellingPrice <= 0) return 0;
    return Math.round(((p.sellingPrice - p.purchasePrice) / p.sellingPrice) * 100);
  });
}
