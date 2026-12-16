import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { Order, OrderStatus } from '../../core/models/business.model';
import { BizoraDataService } from '../../core/services/bizora-data.service';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { KpiCardComponent } from '../../shared/components/kpi-card/kpi-card.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { ResponsiveDataViewComponent } from '../../shared/components/responsive-data-view/responsive-data-view.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { TomanPipe } from '../../shared/pipes/toman.pipe';

@Component({
  selector: 'app-orders-list-page',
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
    MatMenuModule,
    PageHeaderComponent,
    KpiCardComponent,
    StatusBadgeComponent,
    ResponsiveDataViewComponent,
    TomanPipe,
  ],
  template: `
    <app-page-header
      title="فروش و سفارش‌ها"
      subtitle="مدیریت سفارش‌ها، وضعیت پرداخت و پیگیری ارسال"
      [breadcrumb]="['بیزورا', 'عملیات', 'فروش و سفارش‌ها']"
    >
      <button mat-flat-button color="primary" routerLink="/orders/new">
        <mat-icon>add</mat-icon>
        ثبت سفارش جدید
      </button>
    </app-page-header>

    <div class="kpi-row">
      <app-kpi-card label="کل سفارش‌ها" [value]="data.orders().length + ' سفارش'" icon="shopping_cart" />
      <app-kpi-card label="مجموع فروش" [value]="data.totalSales() | toman" icon="payments" />
      <app-kpi-card label="تحویل شده" [value]="deliveredCount() + ' سفارش'" icon="check_circle" />
      <app-kpi-card label="در انتظار تایید" [value]="pendingCount() + ' سفارش'" icon="hourglass_top" />
    </div>

    <div class="filters-bar">
      <mat-form-field appearance="outline" class="search-field">
        <mat-label>جستجو (شماره سفارش یا مشتری)</mat-label>
        <input matInput [ngModel]="search()" (ngModelChange)="search.set($event)" />
        <mat-icon matSuffix>search</mat-icon>
      </mat-form-field>

      <mat-form-field appearance="outline">
        <mat-label>وضعیت سفارش</mat-label>
        <mat-select [ngModel]="statusFilter()" (ngModelChange)="statusFilter.set($event)">
          <mat-option value="all">همه</mat-option>
          <mat-option value="pending_confirmation">در انتظار تایید</mat-option>
          <mat-option value="processing">در حال پردازش</mat-option>
          <mat-option value="shipped">ارسال شده</mat-option>
          <mat-option value="delivered">تحویل شده</mat-option>
          <mat-option value="cancelled">لغو شده</mat-option>
        </mat-select>
      </mat-form-field>

      <mat-form-field appearance="outline">
        <mat-label>وضعیت پرداخت</mat-label>
        <mat-select [ngModel]="paymentFilter()" (ngModelChange)="paymentFilter.set($event)">
          <mat-option value="all">همه</mat-option>
          <mat-option value="paid">پرداخت شده</mat-option>
          <mat-option value="partially_paid">پرداخت جزئی</mat-option>
          <mat-option value="unpaid">پرداخت نشده</mat-option>
          <mat-option value="refunded">مسترد شده</mat-option>
        </mat-select>
      </mat-form-field>

      <mat-form-field appearance="outline">
        <mat-label>کانال فروش</mat-label>
        <mat-select [ngModel]="channelFilter()" (ngModelChange)="channelFilter.set($event)">
          <mat-option value="all">همه</mat-option>
          <mat-option value="website">وب‌سایت</mat-option>
          <mat-option value="instagram">اینستاگرام</mat-option>
          <mat-option value="ai_assistant">دستیار هوشمند</mat-option>
          <mat-option value="in_person">حضوری</mat-option>
          <mat-option value="phone">تلفنی</mat-option>
        </mat-select>
      </mat-form-field>
    </div>

    <app-responsive-data-view
      [items]="filteredOrders()"
      emptyTitle="سفارشی یافت نشد"
      emptyDescription="با فیلترهای انتخاب‌شده سفارشی پیدا نشد."
      emptyIcon="shopping_cart"
    >
      <ng-template #mobileCard let-order>
        <div class="bizora-mobile-card">
          <div class="bmc-head">
            <a class="bmc-title" [routerLink]="['/orders', order.id]">{{ order.orderNumber }}</a>
            <app-status-badge [status]="order.orderStatus" />
          </div>
          <div class="bmc-meta">
            <span>{{ order.customerName }}</span>
            <span>{{ order.date }}</span>
            <app-status-badge [status]="order.paymentStatus" />
          </div>
          <div class="bmc-foot">
            <span class="bmc-amount">{{ order.totalAmount | toman }}</span>
            <div class="bmc-actions">
              <a mat-button color="primary" [routerLink]="['/orders', order.id]">مشاهده</a>
              <a mat-button [routerLink]="['/orders', order.id, 'edit']">ویرایش</a>
            </div>
          </div>
        </div>
      </ng-template>

      <table desktopTable mat-table [dataSource]="filteredOrders()" class="full-width-table">
        <ng-container matColumnDef="orderNumber">
          <th mat-header-cell *matHeaderCellDef>شماره سفارش</th>
          <td mat-cell *matCellDef="let o">
            <a class="link-cell" [routerLink]="['/orders', o.id]">{{ o.orderNumber }}</a>
          </td>
        </ng-container>
        <ng-container matColumnDef="customerName">
          <th mat-header-cell *matHeaderCellDef>مشتری</th>
          <td mat-cell *matCellDef="let o">{{ o.customerName }}</td>
        </ng-container>
        <ng-container matColumnDef="date">
          <th mat-header-cell *matHeaderCellDef>تاریخ</th>
          <td mat-cell *matCellDef="let o">{{ o.date }}</td>
        </ng-container>
        <ng-container matColumnDef="totalAmount">
          <th mat-header-cell *matHeaderCellDef>مبلغ کل</th>
          <td mat-cell *matCellDef="let o">{{ o.totalAmount | toman }}</td>
        </ng-container>
        <ng-container matColumnDef="paymentStatus">
          <th mat-header-cell *matHeaderCellDef>پرداخت</th>
          <td mat-cell *matCellDef="let o"><app-status-badge [status]="o.paymentStatus" /></td>
        </ng-container>
        <ng-container matColumnDef="orderStatus">
          <th mat-header-cell *matHeaderCellDef>وضعیت</th>
          <td mat-cell *matCellDef="let o"><app-status-badge [status]="o.orderStatus" /></td>
        </ng-container>
        <ng-container matColumnDef="actions">
          <th mat-header-cell *matHeaderCellDef>عملیات</th>
          <td mat-cell *matCellDef="let o">
            <button mat-icon-button [matMenuTriggerFor]="orderMenu" aria-label="عملیات">
              <mat-icon>more_vert</mat-icon>
            </button>
            <mat-menu #orderMenu="matMenu">
              <a mat-menu-item [routerLink]="['/orders', o.id]">
                <mat-icon>visibility</mat-icon><span>مشاهده جزئیات</span>
              </a>
              <a mat-menu-item [routerLink]="['/orders', o.id, 'edit']">
                <mat-icon>edit</mat-icon><span>ویرایش</span>
              </a>
              <button mat-menu-item (click)="changeStatus(o, 'delivered')">
                <mat-icon>check_circle</mat-icon><span>تغییر به تحویل شده</span>
              </button>
              <button mat-menu-item (click)="printOrder(o)">
                <mat-icon>print</mat-icon><span>چاپ سفارش</span>
              </button>
              <button mat-menu-item (click)="cancelOrder(o)">
                <mat-icon color="warn">cancel</mat-icon><span>لغو سفارش</span>
              </button>
            </mat-menu>
          </td>
        </ng-container>

        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
        <tr mat-row *matRowDef="let row; columns: displayedColumns"></tr>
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
export class OrdersListPage {
  readonly data = inject(BizoraDataService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  readonly displayedColumns = ['orderNumber', 'customerName', 'date', 'totalAmount', 'paymentStatus', 'orderStatus', 'actions'];
  readonly search = signal('');
  readonly statusFilter = signal('all');
  readonly paymentFilter = signal('all');
  readonly channelFilter = signal('all');

  readonly deliveredCount = computed(() => this.data.orders().filter((o) => o.orderStatus === 'delivered').length);
  readonly pendingCount = computed(() => this.data.orders().filter((o) => o.orderStatus === 'pending_confirmation').length);

  readonly filteredOrders = computed(() => {
    const q = this.search().trim().toLowerCase();
    return this.data.orders().filter((o) => {
      const matchQ = !q || o.orderNumber.toLowerCase().includes(q) || o.customerName.toLowerCase().includes(q);
      const matchS = this.statusFilter() === 'all' || o.orderStatus === this.statusFilter();
      const matchP = this.paymentFilter() === 'all' || o.paymentStatus === this.paymentFilter();
      const matchC = this.channelFilter() === 'all' || o.channel === this.channelFilter();
      return matchQ && matchS && matchP && matchC;
    });
  });

  changeStatus(order: Order, status: OrderStatus): void {
    this.data.updateOrderStatus(order.id, status);
    this.snackBar.open('وضعیت سفارش به‌روزرسانی شد.', 'بستن', { duration: 2500 });
  }

  cancelOrder(order: Order): void {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: { title: 'لغو سفارش', message: `آیا از لغو سفارش ${order.orderNumber} مطمئن هستید؟` },
    });
    ref.afterClosed().subscribe((ok) => {
      if (ok) {
        this.data.updateOrderStatus(order.id, 'cancelled', 'لغو توسط کاربر');
        this.snackBar.open('سفارش لغو شد.', 'بستن', { duration: 2500 });
      }
    });
  }

  printOrder(order: Order): void {
    window.print();
    this.snackBar.open(`آماده چاپ سفارش ${order.orderNumber}`, 'بستن', { duration: 2000 });
  }
}
