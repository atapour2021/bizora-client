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
import { LayoutService } from '../../core/services/layout.service';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { KpiCardComponent } from '../../shared/components/kpi-card/kpi-card.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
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
    EmptyStateComponent,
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

    @if (filtered().length === 0) {
      <app-empty-state title="محصولی یافت نشد" icon="inventory_2" />
    } @else if (layoutService.isMobile()) {
      <div class="mobile-cards">
        @for (p of filtered(); track p.id) {
          <div class="mobile-card">
            <div class="mc-head">
              <strong>{{ p.name }}</strong>
              <app-status-badge [status]="data.getProductStockStatus(p)" />
            </div>
            <div class="mc-meta">{{ p.sku }} • {{ p.category }} • موجودی: {{ data.getProductTotalStock(p) }}</div>
            <div class="mc-foot">
              <span>{{ p.sellingPrice | toman }}</span>
              <div>
                <a mat-button color="primary" [routerLink]="['/products', p.id]">مشاهده</a>
                <a mat-button [routerLink]="['/products', p.id, 'edit']">ویرایش</a>
              </div>
            </div>
          </div>
        }
      </div>
    } @else {
      <div class="table-card">
        <table mat-table [dataSource]="filtered()" class="full-width-table">
          <ng-container matColumnDef="name">
            <th mat-header-cell *matHeaderCellDef>نام محصول</th>
            <td mat-cell *matCellDef="let p">
              <a class="link-cell" [routerLink]="['/products', p.id]">{{ p.name }}</a>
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
      </div>
    }
  `,
  styles: [`
    .kpi-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 12px; margin-bottom: 16px; }
    .filters-bar { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 16px; }
    .search-field { flex: 1; min-width: 220px; }
    .table-card { background: var(--bizora-bg-surface); border: 1px solid var(--bizora-border-color); border-radius: var(--bizora-radius-md); overflow-x: auto; }
    .full-width-table { width: 100%; background: transparent; }
    .link-cell { color: var(--bizora-primary); font-weight: 600; text-decoration: none; }
    .mobile-cards { display: flex; flex-direction: column; gap: 10px; }
    .mobile-card { background: var(--bizora-bg-surface); border: 1px solid var(--bizora-border-color); border-radius: var(--bizora-radius-md); padding: 14px; }
    .mc-head, .mc-foot { display: flex; justify-content: space-between; align-items: center; }
    .mc-meta { font-size: 0.78rem; color: var(--bizora-text-secondary); margin: 6px 0; }
  `],
})
export class ProductsListPage {
  readonly data = inject(BizoraDataService);
  readonly layoutService = inject(LayoutService);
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
