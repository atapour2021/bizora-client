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
import { Customer } from '../../core/models/business.model';
import { BizoraDataService } from '../../core/services/bizora-data.service';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { KpiCardComponent } from '../../shared/components/kpi-card/kpi-card.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { ResponsiveDataViewComponent } from '../../shared/components/responsive-data-view/responsive-data-view.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { TomanPipe } from '../../shared/pipes/toman.pipe';

@Component({
  selector: 'app-customers-list-page',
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
      title="مشتریان"
      subtitle="مدیریت ارتباط با مشتریان، سوابق خرید و تحلیل ارزش طول عمر"
      [breadcrumb]="['بیزورا', 'عملیات', 'مشتریان']"
    >
      <button mat-flat-button color="primary" routerLink="/customers/new">
        <mat-icon>person_add</mat-icon>
        مشتری جدید
      </button>
    </app-page-header>

    <div class="kpi-row">
      <app-kpi-card label="کل مشتریان" [value]="data.customers().length + ' نفر'" icon="group" />
      <app-kpi-card label="مشتریان جدید" [value]="newCount() + ' نفر'" icon="person_add" />
      <app-kpi-card label="مشتریان وفادار (VIP)" [value]="vipCount() + ' نفر'" icon="star" />
      <app-kpi-card label="ارزش طول عمر کل" [value]="totalLtv() | toman" icon="payments" />
    </div>

    <div class="filters-bar">
      <mat-form-field appearance="outline" class="search-field">
        <mat-label>جستجو (نام، تلفن یا ایمیل)</mat-label>
        <input matInput [ngModel]="search()" (ngModelChange)="search.set($event)" />
        <mat-icon matSuffix>search</mat-icon>
      </mat-form-field>

      <mat-form-field appearance="outline">
        <mat-label>نوع مشتری</mat-label>
        <mat-select [ngModel]="typeFilter()" (ngModelChange)="typeFilter.set($event)">
          <mat-option value="all">همه</mat-option>
          <mat-option value="vip">VIP</mat-option>
          <mat-option value="regular">عادی</mat-option>
          <mat-option value="wholesale">عمده</mat-option>
          <mat-option value="new">جدید</mat-option>
        </mat-select>
      </mat-form-field>
    </div>

    <app-responsive-data-view
      [items]="filtered()"
      emptyTitle="مشتری یافت نشد"
      emptyIcon="group"
    >
      <ng-template #mobileCard let-c>
        <div class="bizora-mobile-card">
          <div class="bmc-head">
            <a class="bmc-title" [routerLink]="['/customers', c.id]">{{ c.name }}</a>
            <app-status-badge [status]="c.status" />
          </div>
          <div class="bmc-meta">
            <span>{{ c.phone }}</span>
            <span>{{ c.email }}</span>
            <span>آخرین خرید: {{ c.lastPurchaseDate }}</span>
          </div>
          <div class="bmc-foot">
            <span class="bmc-amount">{{ c.totalPurchases | toman }}</span>
            <div class="bmc-actions">
              <a mat-button color="primary" [routerLink]="['/customers', c.id]">مشاهده</a>
              <a mat-button [routerLink]="['/customers', c.id, 'edit']">ویرایش</a>
              <button mat-icon-button color="warn" (click)="deleteCustomer(c)" aria-label="حذف">
                <mat-icon>delete</mat-icon>
              </button>
            </div>
          </div>
        </div>
      </ng-template>

      <table desktopTable mat-table [dataSource]="filtered()" class="full-width-table">
        <ng-container matColumnDef="name">
          <th mat-header-cell *matHeaderCellDef>نام مشتری</th>
          <td mat-cell *matCellDef="let c">
            <a class="link-cell" [routerLink]="['/customers', c.id]">{{ c.name }}</a>
          </td>
        </ng-container>
        <ng-container matColumnDef="phone">
          <th mat-header-cell *matHeaderCellDef>تلفن</th>
          <td mat-cell *matCellDef="let c">{{ c.phone }}</td>
        </ng-container>
        <ng-container matColumnDef="email">
          <th mat-header-cell *matHeaderCellDef>ایمیل</th>
          <td mat-cell *matCellDef="let c">{{ c.email }}</td>
        </ng-container>
        <ng-container matColumnDef="totalPurchases">
          <th mat-header-cell *matHeaderCellDef>مجموع خرید</th>
          <td mat-cell *matCellDef="let c">{{ c.totalPurchases | toman }}</td>
        </ng-container>
        <ng-container matColumnDef="lastPurchaseDate">
          <th mat-header-cell *matHeaderCellDef>آخرین خرید</th>
          <td mat-cell *matCellDef="let c">{{ c.lastPurchaseDate }}</td>
        </ng-container>
        <ng-container matColumnDef="actions">
          <th mat-header-cell *matHeaderCellDef>عملیات</th>
          <td mat-cell *matCellDef="let c">
            <a mat-icon-button [routerLink]="['/customers', c.id]" aria-label="مشاهده"><mat-icon>visibility</mat-icon></a>
            <a mat-icon-button [routerLink]="['/customers', c.id, 'edit']" aria-label="ویرایش"><mat-icon>edit</mat-icon></a>
            <button mat-icon-button color="warn" (click)="deleteCustomer(c)" aria-label="حذف"><mat-icon>delete</mat-icon></button>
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
  `],
})
export class CustomersListPage {
  readonly data = inject(BizoraDataService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  readonly columns = ['name', 'phone', 'email', 'totalPurchases', 'lastPurchaseDate', 'actions'];
  readonly search = signal('');
  readonly typeFilter = signal('all');

  readonly newCount = computed(() => this.data.customers().filter((c) => c.type === 'new').length);
  readonly vipCount = computed(() => this.data.customers().filter((c) => c.type === 'vip').length);
  readonly totalLtv = computed(() => this.data.customers().reduce((s, c) => s + c.totalPurchases, 0));

  readonly filtered = computed(() => {
    const q = this.search().trim().toLowerCase();
    return this.data.customers().filter((c) => {
      const matchQ = !q || c.name.toLowerCase().includes(q) || c.phone.includes(q) || c.email.toLowerCase().includes(q);
      const matchT = this.typeFilter() === 'all' || c.type === this.typeFilter();
      return matchQ && matchT;
    });
  });

  deleteCustomer(c: Customer): void {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: { title: 'حذف مشتری', message: `آیا از حذف ${c.name} مطمئن هستید؟` },
    });
    ref.afterClosed().subscribe((ok) => {
      if (ok) {
        this.data.deleteCustomer(c.id);
        this.snackBar.open('مشتری حذف شد.', 'بستن', { duration: 2500 });
      }
    });
  }
}
