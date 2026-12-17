import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { Product } from '../../core/models/business.model';
import { BizoraDataService } from '../../core/services/bizora-data.service';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { KpiCardComponent } from '../../shared/components/kpi-card/kpi-card.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { ResponsiveDataViewComponent } from '../../shared/components/responsive-data-view/responsive-data-view.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { TomanPipe } from '../../shared/pipes/toman.pipe';

@Component({
  selector: 'app-products-list-page',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    PageHeaderComponent,
    KpiCardComponent,
    StatusBadgeComponent,
    ResponsiveDataViewComponent,
    TomanPipe,
  ],
  template: `
    <app-page-header
      title="محصولات"
      subtitle="کاتالوگ کالاها، قیمت‌گذاری و حاشیه سود"
      [breadcrumb]="['بیزورا', 'عملیات', 'محصولات']"
    >
      <button mat-flat-button color="primary" routerLink="/products/new">
        <mat-icon>add</mat-icon>
        افزودن محصول
      </button>
    </app-page-header>

    <div class="kpi-row">
      <app-kpi-card label="کل محصولات" [value]="data.products().length + ' کالا'" icon="inventory_2" />
      <app-kpi-card label="محصولات فعال" [value]="activeCount() + ' کالا'" icon="check_circle" />
      <app-kpi-card label="کمبود موجودی" [value]="lowStockCount() + ' کالا'" icon="warning" />
      <app-kpi-card label="ارزش کل موجودی" [value]="data.inventoryValue() | toman" icon="payments" />
    </div>

    <div class="filters-bar">
      <mat-form-field appearance="outline" class="search-field">
        <mat-label>جستجو (نام محصول یا SKU)</mat-label>
        <input matInput [ngModel]="search()" (ngModelChange)="search.set($event)" />
        <mat-icon matSuffix>search</mat-icon>
      </mat-form-field>

      <mat-form-field appearance="outline">
        <mat-label>وضعیت موجودی</mat-label>
        <mat-select [ngModel]="stockFilter()" (ngModelChange)="stockFilter.set($event)">
          <mat-option value="all">همه</mat-option>
          <mat-option value="in_stock">موجود</mat-option>
          <mat-option value="low_stock">کمبود موجودی</mat-option>
          <mat-option value="out_of_stock">ناموجود</mat-option>
        </mat-select>
      </mat-form-field>
    </div>

    <app-responsive-data-view
      [items]="filtered()"
      emptyTitle="محصولی یافت نشد"
      emptyIcon="inventory_2"
    >
      <ng-template #mobileCard let-p>
        <div class="bizora-mobile-card">
          <div class="bmc-head">
            <div class="prod-cell">
              <img [src]="p.imageUrl || 'assets/icon/favicon.png'" (error)="onImgError($event)" alt="" class="prod-thumb" />
              <a class="bmc-title" [routerLink]="['/products', p.id]">{{ p.name }}</a>
            </div>
            <app-status-badge [status]="data.getProductStockStatus(p)" />
          </div>
          <div class="bmc-meta">
            <span>کد: {{ p.sku }}</span>
            <span>{{ p.category }}</span>
            <span>موجودی: {{ data.getProductTotalStock(p) }}</span>
          </div>
          <div class="bmc-foot">
            <span class="bmc-amount">{{ p.sellingPrice | toman }}</span>
            <div class="bmc-actions">
              <a mat-button color="primary" [routerLink]="['/products', p.id]">مشاهده</a>
              <a mat-button [routerLink]="['/products', p.id, 'edit']">ویرایش</a>
              <button mat-icon-button color="warn" (click)="deleteProduct(p)" aria-label="حذف">
                <mat-icon>delete</mat-icon>
              </button>
            </div>
          </div>
        </div>
      </ng-template>

      <table desktopTable mat-table [dataSource]="filtered()" class="full-width-table">
        <ng-container matColumnDef="name">
          <th mat-header-cell *matHeaderCellDef>نام محصول</th>
          <td mat-cell *matCellDef="let p">
            <div class="prod-cell">
              <img [src]="p.imageUrl || 'assets/icon/favicon.png'" (error)="onImgError($event)" alt="" class="prod-thumb" />
              <a class="link-cell" [routerLink]="['/products', p.id]">{{ p.name }}</a>
            </div>
          </td>
        </ng-container>
        <ng-container matColumnDef="sku">
          <th mat-header-cell *matHeaderCellDef>کد (SKU)</th>
          <td mat-cell *matCellDef="let p">{{ p.sku }}</td>
        </ng-container>
        <ng-container matColumnDef="category">
          <th mat-header-cell *matHeaderCellDef>دسته‌بندی</th>
          <td mat-cell *matCellDef="let p">{{ p.category }}</td>
        </ng-container>
        <ng-container matColumnDef="sellingPrice">
          <th mat-header-cell *matHeaderCellDef>قیمت فروش</th>
          <td mat-cell *matCellDef="let p">{{ p.sellingPrice | toman }}</td>
        </ng-container>
        <ng-container matColumnDef="stock">
          <th mat-header-cell *matHeaderCellDef>موجودی</th>
          <td mat-cell *matCellDef="let p">{{ data.getProductTotalStock(p) }}</td>
        </ng-container>
        <ng-container matColumnDef="status">
          <th mat-header-cell *matHeaderCellDef>وضعیت</th>
          <td mat-cell *matCellDef="let p"><app-status-badge [status]="data.getProductStockStatus(p)" /></td>
        </ng-container>
        <ng-container matColumnDef="actions">
          <th mat-header-cell *matHeaderCellDef>عملیات</th>
          <td mat-cell *matCellDef="let p">
            <a mat-icon-button [routerLink]="['/products', p.id]" aria-label="مشاهده"><mat-icon>visibility</mat-icon></a>
            <a mat-icon-button [routerLink]="['/products', p.id, 'edit']" aria-label="ویرایش"><mat-icon>edit</mat-icon></a>
            <button mat-icon-button color="warn" (click)="deleteProduct(p)" aria-label="حذف"><mat-icon>delete</mat-icon></button>
          </td>
        </ng-container>
        <tr mat-header-row *matHeaderRowDef="columns"></tr>
        <tr mat-row *matRowDef="let row; columns: columns"></tr>
      </table>
    </app-responsive-data-view>
  `,
  styles: [`
    .kpi-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 12px; margin-bottom: 16px; }
    .filters-bar { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 16px; }
    .search-field { flex: 1; min-width: 220px; }
    .link-cell { color: var(--bizora-primary); font-weight: 600; text-decoration: none; }
    .prod-cell { display: flex; align-items: center; gap: 10px; }
    .prod-thumb { width: 34px; height: 34px; border-radius: 8px; object-fit: cover; border: 1px solid var(--bizora-border-subtle); }
  `],
})
export class ProductsListPage {
  readonly data = inject(BizoraDataService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  readonly columns = ['name', 'sku', 'category', 'sellingPrice', 'stock', 'status', 'actions'];
  readonly search = signal('');
  readonly stockFilter = signal('all');

  readonly activeCount = computed(() => this.data.products().filter((p) => p.active).length);
  readonly lowStockCount = computed(() =>
    this.data.products().filter((p) => this.data.getProductStockStatus(p) === 'low_stock').length
  );

  readonly filtered = computed(() => {
    const q = this.search().trim().toLowerCase();
    return this.data.products().filter((p) => {
      const matchQ = !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q);
      const matchS = this.stockFilter() === 'all' || this.data.getProductStockStatus(p) === this.stockFilter();
      return matchQ && matchS;
    });
  });

  onImgError(event: Event): void {
    (event.target as HTMLImageElement).src = 'assets/icon/favicon.png';
  }

  deleteProduct(p: Product): void {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: { title: 'حذف محصول', message: `آیا از حذف ${p.name} مطمئن هستید؟` },
    });
    ref.afterClosed().subscribe((ok) => {
      if (ok) {
        this.data.deleteProduct(p.id);
        this.snackBar.open('محصول حذف شد.', 'بستن', { duration: 2500 });
      }
    });
  }
}
