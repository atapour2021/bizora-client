import { HttpClient } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { Router, RouterLink } from '@angular/router';
import { environment } from '../../../environments/environment';
import { BizoraDataService } from '../../core/services/bizora-data.service';
import { KpiCardComponent } from '../../shared/components/kpi-card/kpi-card.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { ResponsiveDataViewComponent } from '../../shared/components/responsive-data-view/responsive-data-view.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { TomanPipe } from '../../shared/pipes/toman.pipe';

@Component({
  selector: 'app-quotations-list-page',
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
      title="پیش‌فاکتورها"
      subtitle="مدیریت پیش‌فاکتورها و تبدیل به سفارش"
      [breadcrumb]="['بیزورا', 'عملیات', 'پیش‌فاکتور و فاکتور']"
    >
      <a mat-stroked-button routerLink="/invoices">فاکتورها</a>
      <a mat-flat-button color="primary" routerLink="/quotations/new">
        <mat-icon>add</mat-icon>
        پیش‌فاکتور جدید
      </a>
    </app-page-header>

    <div class="kpi-row">
      <app-kpi-card label="کل پیش‌فاکتورها" [value]="data.quotations().length + ' مورد'" icon="receipt_long" />
      <app-kpi-card label="در انتظار تایید" [value]="pendingCount() + ' مورد'" icon="hourglass_top" />
      <app-kpi-card label="تایید شده" [value]="acceptedCount() + ' مورد'" icon="check_circle" />
    </div>

    <div class="filters-bar">
      <mat-form-field appearance="outline" class="search-field">
        <mat-label>جستجو</mat-label>
        <input matInput [ngModel]="search()" (ngModelChange)="search.set($event)" />
      </mat-form-field>
      <mat-form-field appearance="outline">
        <mat-label>وضعیت</mat-label>
        <mat-select [ngModel]="statusFilter()" (ngModelChange)="statusFilter.set($event)">
          <mat-option value="all">همه</mat-option>
          <mat-option value="pending">در انتظار</mat-option>
          <mat-option value="accepted">تایید شده</mat-option>
          <mat-option value="draft">پیش‌نویس</mat-option>
        </mat-select>
      </mat-form-field>
    </div>

    <app-responsive-data-view
      [items]="filtered()"
      emptyTitle="پیش‌فاکتوری یافت نشد"
      emptyIcon="receipt_long"
    >
      <ng-template #mobileCard let-q>
        <div class="bizora-mobile-card">
          <div class="bmc-head">
            <a class="bmc-title" [routerLink]="['/quotations', q.id]">{{ q.quotationNumber }}</a>
            <app-status-badge [status]="q.status" />
          </div>
          <div class="bmc-meta">
            <span>{{ q.customerName }}</span>
            <span>صدور: {{ q.issueDate }}</span>
          </div>
          <div class="bmc-foot">
            <span class="bmc-amount">{{ q.totalAmount | toman }}</span>
            <div class="bmc-actions">
              <button mat-icon-button (click)="convert(q.id)" aria-label="تبدیل به سفارش">
                <mat-icon>shopping_cart_checkout</mat-icon>
              </button>
              <button mat-icon-button (click)="data.duplicateQuotation(q.id)" aria-label="کپی">
                <mat-icon>content_copy</mat-icon>
              </button>
              <button mat-icon-button color="warn" (click)="data.deleteQuotation(q.id)" aria-label="حذف">
                <mat-icon>delete</mat-icon>
              </button>
            </div>
          </div>
        </div>
      </ng-template>

      <table desktopTable mat-table [dataSource]="filtered()" class="full-width-table">
        <ng-container matColumnDef="quotationNumber">
          <th mat-header-cell *matHeaderCellDef>شماره</th>
          <td mat-cell *matCellDef="let q"><a class="link" [routerLink]="['/quotations', q.id]">{{ q.quotationNumber }}</a></td>
        </ng-container>
        <ng-container matColumnDef="customerName">
          <th mat-header-cell *matHeaderCellDef>مشتری</th>
          <td mat-cell *matCellDef="let q">{{ q.customerName }}</td>
        </ng-container>
        <ng-container matColumnDef="issueDate">
          <th mat-header-cell *matHeaderCellDef>تاریخ صدور</th>
          <td mat-cell *matCellDef="let q">{{ q.issueDate }}</td>
        </ng-container>
        <ng-container matColumnDef="totalAmount">
          <th mat-header-cell *matHeaderCellDef>مبلغ</th>
          <td mat-cell *matCellDef="let q">{{ q.totalAmount | toman }}</td>
        </ng-container>
        <ng-container matColumnDef="status">
          <th mat-header-cell *matHeaderCellDef>وضعیت</th>
          <td mat-cell *matCellDef="let q"><app-status-badge [status]="q.status" /></td>
        </ng-container>
        <ng-container matColumnDef="actions">
          <th mat-header-cell *matHeaderCellDef>عملیات</th>
          <td mat-cell *matCellDef="let q">
            <button mat-icon-button (click)="convert(q.id)" title="تبدیل به سفارش"><mat-icon>shopping_cart_checkout</mat-icon></button>
            <button mat-icon-button (click)="data.duplicateQuotation(q.id)" title="کپی"><mat-icon>content_copy</mat-icon></button>
            <button mat-icon-button color="warn" (click)="remove(q.id)" title="حذف"><mat-icon>delete</mat-icon></button>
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
    .link { color: var(--bizora-primary); font-weight: 600; text-decoration: none; }
  `],
})
export class QuotationsListPage {
  readonly data = inject(BizoraDataService);
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  readonly columns = ['quotationNumber', 'customerName', 'issueDate', 'totalAmount', 'status', 'actions'];
  readonly search = signal('');
  readonly statusFilter = signal('all');

  readonly pendingCount = computed(() => this.data.quotations().filter((q) => q.status === 'pending').length);
  readonly acceptedCount = computed(() => this.data.quotations().filter((q) => q.status === 'accepted').length);

  readonly filtered = computed(() => {
    const q = this.search().trim().toLowerCase();
    return this.data.quotations().filter((item) => {
      const matchQ = !q || item.quotationNumber.toLowerCase().includes(q) || item.customerName.toLowerCase().includes(q);
      const matchS = this.statusFilter() === 'all' || item.status === this.statusFilter();
      return matchQ && matchS;
    });
  });

  convert(id: string): void {
    if (!confirm('آیا از تبدیل این پیش‌فاکتور به سفارش مطمئن هستید؟')) return;
    this.http.post(`${environment.apiUrl}/quotations/${id}/convert`, {}).subscribe({
      next: () => {
        this.data.refreshAll();
        this.snackBar
          .open('پیش‌فاکتور با موفقیت به سفارش تبدیل شد.', 'مشاهده سفارش‌ها', { duration: 3000 })
          .onAction()
          .subscribe(() => this.router.navigate(['/orders']));
      },
    });
  }

  remove(id: string): void {
    if (!confirm('آیا از حذف این پیش‌فاکتور مطمئن هستید؟')) return;
    this.http.delete(`${environment.apiUrl}/quotations/${id}`).subscribe({
      next: () => {
        this.data.refreshAll();
        this.snackBar.open('پیش‌فاکتور حذف شد.', 'بستن', { duration: 2500 });
      },
    });
  }
}
