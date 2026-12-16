import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';
import { RouterLink } from '@angular/router';
import { BizoraDataService } from '../../core/services/bizora-data.service';
import { KpiCardComponent } from '../../shared/components/kpi-card/kpi-card.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { ResponsiveDataViewComponent } from '../../shared/components/responsive-data-view/responsive-data-view.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { TomanPipe } from '../../shared/pipes/toman.pipe';

@Component({
  selector: 'app-inventory-page',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatTabsModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressBarModule,
    PageHeaderComponent,
    KpiCardComponent,
    StatusBadgeComponent,
    ResponsiveDataViewComponent,
    TomanPipe,
  ],
  template: `
    <app-page-header
      title="مدیریت انبار"
      subtitle="کنترل موجودی انبارها، گردش کالا و پیش‌بینی هوش مصنوعی"
      [breadcrumb]="['بیزورا', 'عملیات', 'انبار']"
    />

    <div class="kpi-row">
      <app-kpi-card label="ارزش کل موجودی" [value]="data.inventoryValue() | toman" icon="payments" />
      <app-kpi-card label="تعداد کالاها" [value]="data.products().length + ' کالا'" icon="inventory_2" />
      <app-kpi-card label="کمبود موجودی" [value]="lowStockCount() + ' کالا'" icon="warning" />
      <app-kpi-card label="ناموجود" [value]="outOfStockCount() + ' کالا'" icon="error" />
    </div>

    <div class="ai-banner">
      <mat-icon>auto_awesome</mat-icon>
      <div>
        <strong>تحلیل هوشمند انبار:</strong>
        <span>هدفون بی‌سیم نویزکنسلینگ و ساعت هوشمند سری ۹ طی ۵ روز آینده به اتمام می‌رسند. پیشنهاد سفارش مجدد: ۱۵ عدد.</span>
      </div>
    </div>

    <mat-tab-group>
      <mat-tab label="موجودی کالاها">
        <div class="tab-body">
          <mat-form-field appearance="outline" class="search-field">
            <mat-label>جستجوی کالا</mat-label>
            <input matInput [ngModel]="search()" (ngModelChange)="search.set($event)" />
          </mat-form-field>

          <app-responsive-data-view
            [items]="filteredProducts()"
            emptyTitle="کالایی یافت نشد"
            emptyIcon="inventory_2"
          >
            <ng-template #mobileCard let-p>
              <div class="bizora-mobile-card">
                <div class="bmc-head">
                  <a class="bmc-title" [routerLink]="['/products', p.id]">{{ p.name }}</a>
                  <app-status-badge [status]="data.getProductStockStatus(p)" />
                </div>
                <div class="bmc-meta">
                  <span>مرکزی: {{ p.stockCentral }}</span>
                  <span>فروشگاه: {{ p.stockStore }}</span>
                  <span>کل: <strong>{{ data.getProductTotalStock(p) }}</strong></span>
                </div>
                <div class="bmc-foot">
                  <span class="bmc-amount">{{ (data.getProductTotalStock(p) * p.purchasePrice) | toman }}</span>
                  <div class="bmc-actions">
                    <button mat-icon-button color="primary" (click)="adjust(p.id, 5)" aria-label="افزایش">
                      <mat-icon>add_circle</mat-icon>
                    </button>
                    <button mat-icon-button color="warn" (click)="adjust(p.id, -1)" aria-label="کاهش">
                      <mat-icon>remove_circle</mat-icon>
                    </button>
                  </div>
                </div>
              </div>
            </ng-template>

            <table desktopTable mat-table [dataSource]="filteredProducts()" class="full-width-table">
              <ng-container matColumnDef="name">
                <th mat-header-cell *matHeaderCellDef>محصول</th>
                <td mat-cell *matCellDef="let p"><a class="link" [routerLink]="['/products', p.id]">{{ p.name }}</a></td>
              </ng-container>
              <ng-container matColumnDef="central">
                <th mat-header-cell *matHeaderCellDef>مرکزی</th>
                <td mat-cell *matCellDef="let p">{{ p.stockCentral }}</td>
              </ng-container>
              <ng-container matColumnDef="store">
                <th mat-header-cell *matHeaderCellDef>فروشگاه</th>
                <td mat-cell *matCellDef="let p">{{ p.stockStore }}</td>
              </ng-container>
              <ng-container matColumnDef="total">
                <th mat-header-cell *matHeaderCellDef>کل</th>
                <td mat-cell *matCellDef="let p"><strong>{{ data.getProductTotalStock(p) }}</strong></td>
              </ng-container>
              <ng-container matColumnDef="status">
                <th mat-header-cell *matHeaderCellDef>وضعیت</th>
                <td mat-cell *matCellDef="let p"><app-status-badge [status]="data.getProductStockStatus(p)" /></td>
              </ng-container>
              <ng-container matColumnDef="actions">
                <th mat-header-cell *matHeaderCellDef>تعدیل سریع</th>
                <td mat-cell *matCellDef="let p">
                  <button mat-icon-button color="primary" (click)="adjust(p.id, 5)" title="افزایش +۵"><mat-icon>add_circle</mat-icon></button>
                  <button mat-icon-button color="warn" (click)="adjust(p.id, -1)" title="کاهش -۱"><mat-icon>remove_circle</mat-icon></button>
                </td>
              </ng-container>
              <tr mat-header-row *matHeaderRowDef="stockCols"></tr>
              <tr mat-row *matRowDef="let row; columns: stockCols"></tr>
            </table>
          </app-responsive-data-view>
        </div>
      </mat-tab>

      <mat-tab label="گردش کالا">
        <div class="tab-body">
          <app-responsive-data-view
            [items]="data.movements()"
            emptyTitle="گردش کالایی ثبت نشده است"
            emptyIcon="swap_horiz"
          >
            <ng-template #mobileCard let-m>
              <div class="bizora-mobile-card">
                <div class="bmc-head">
                  <span class="bmc-title">{{ m.productName }}</span>
                  <span class="bmc-amount">{{ m.quantity }} عدد</span>
                </div>
                <div class="bmc-meta">
                  <span>نوع: {{ m.type }}</span>
                  <span>تاریخ: {{ m.date }}</span>
                  <span>{{ m.sourceWarehouse }} ← {{ m.destinationWarehouse }}</span>
                </div>
                @if (m.description) {
                  <div class="bmc-meta">{{ m.description }}</div>
                }
              </div>
            </ng-template>

            <table desktopTable mat-table [dataSource]="data.movements()" class="full-width-table">
              <ng-container matColumnDef="productName">
                <th mat-header-cell *matHeaderCellDef>محصول</th>
                <td mat-cell *matCellDef="let m">{{ m.productName }}</td>
              </ng-container>
              <ng-container matColumnDef="type">
                <th mat-header-cell *matHeaderCellDef>نوع</th>
                <td mat-cell *matCellDef="let m">{{ m.type }}</td>
              </ng-container>
              <ng-container matColumnDef="quantity">
                <th mat-header-cell *matHeaderCellDef>تعداد</th>
                <td mat-cell *matCellDef="let m">{{ m.quantity }}</td>
              </ng-container>
              <ng-container matColumnDef="date">
                <th mat-header-cell *matHeaderCellDef>تاریخ</th>
                <td mat-cell *matCellDef="let m">{{ m.date }}</td>
              </ng-container>
              <ng-container matColumnDef="description">
                <th mat-header-cell *matHeaderCellDef>توضیحات</th>
                <td mat-cell *matCellDef="let m">{{ m.description }}</td>
              </ng-container>
              <tr mat-header-row *matHeaderRowDef="movCols"></tr>
              <tr mat-row *matRowDef="let row; columns: movCols"></tr>
            </table>
          </app-responsive-data-view>
        </div>
      </mat-tab>

      <mat-tab label="انبارها">
        <div class="tab-body warehouses-grid">
          @for (w of data.warehouses(); track w.id) {
            <div class="wh-card">
              <h3>{{ w.name }}</h3>
              <p>{{ w.location }} • مسئول: {{ w.manager }}</p>
              <div class="cap-row">
                <span>ظرفیت اشغال‌شده</span>
                <strong>{{ w.capacityPercent }}٪</strong>
              </div>
              <mat-progress-bar mode="determinate" [value]="w.capacityPercent" />
            </div>
          }
        </div>
      </mat-tab>
    </mat-tab-group>
  `,
  styles: [`
    .kpi-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 12px; margin-bottom: 16px; }
    .ai-banner { display: flex; align-items: center; gap: 12px; padding: 14px; border-radius: var(--bizora-radius-md); background: var(--bizora-primary-soft); color: var(--bizora-primary); margin-bottom: 16px; font-size: 0.85rem; }
    .tab-body { padding-top: 16px; }
    .search-field { width: 100%; max-width: 340px; }
    .link { color: var(--bizora-primary); font-weight: 600; text-decoration: none; }
    .warehouses-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px; }
    .wh-card { background: var(--bizora-bg-surface); border: 1px solid var(--bizora-border-color); border-radius: var(--bizora-radius-md); padding: 16px; h3 { margin: 0 0 6px; } p { margin: 0 0 12px; font-size: 0.8rem; color: var(--bizora-text-secondary); } }
    .cap-row { display: flex; justify-content: space-between; font-size: 0.8rem; margin-bottom: 6px; }
  `],
})
export class InventoryPage {
  readonly data = inject(BizoraDataService);
  private readonly snackBar = inject(MatSnackBar);
  readonly search = signal('');
  readonly stockCols = ['name', 'central', 'store', 'total', 'status', 'actions'];
  readonly movCols = ['productName', 'type', 'quantity', 'date', 'description'];

  readonly lowStockCount = computed(() => this.data.products().filter((p) => this.data.getProductStockStatus(p) === 'low_stock').length);
  readonly outOfStockCount = computed(() => this.data.products().filter((p) => this.data.getProductStockStatus(p) === 'out_of_stock').length);

  readonly filteredProducts = computed(() => {
    const q = this.search().trim().toLowerCase();
    return this.data.products().filter((p) => !q || p.name.toLowerCase().includes(q));
  });

  adjust(productId: string, delta: number): void {
    this.data.adjustProductStock(productId, 'central', delta, delta > 0 ? 'افزایش موجودی دستی' : 'کاهش موجودی دستی');
    this.snackBar.open('موجودی انبار به‌روزرسانی شد.', 'بستن', { duration: 2000 });
  }
}
