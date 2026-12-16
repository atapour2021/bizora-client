import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { BizoraDataService } from '../../core/services/bizora-data.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { TomanPipe } from '../../shared/pipes/toman.pipe';

@Component({
  selector: 'app-invoices-page',
  standalone: true,
  imports: [RouterLink, MatButtonModule, MatIconModule, MatTableModule, PageHeaderComponent, StatusBadgeComponent, TomanPipe],
  template: `
    <app-page-header title="فاکتورها" subtitle="مدیریت فاکتورهای صادر شده و وضعیت پرداخت" [breadcrumb]="['بیزورا', 'عملیات', 'فاکتورها']">
      <a mat-stroked-button routerLink="/quotations">پیش‌فاکتورها</a>
      <button mat-flat-button color="primary" (click)="createFromFirstOrder()">
        <mat-icon>add</mat-icon>
        صدور فاکتور از سفارش
      </button>
    </app-page-header>

    <div class="table-card">
      <table mat-table [dataSource]="data.invoices()" class="full-width-table">
        <ng-container matColumnDef="invoiceNumber">
          <th mat-header-cell *matHeaderCellDef>شماره فاکتور</th>
          <td mat-cell *matCellDef="let i">{{ i.invoiceNumber }}</td>
        </ng-container>
        <ng-container matColumnDef="customerName">
          <th mat-header-cell *matHeaderCellDef>مشتری</th>
          <td mat-cell *matCellDef="let i">{{ i.customerName }}</td>
        </ng-container>
        <ng-container matColumnDef="issueDate">
          <th mat-header-cell *matHeaderCellDef>تاریخ صدور</th>
          <td mat-cell *matCellDef="let i">{{ i.issueDate }}</td>
        </ng-container>
        <ng-container matColumnDef="amount">
          <th mat-header-cell *matHeaderCellDef>مبلغ</th>
          <td mat-cell *matCellDef="let i">{{ i.amount | toman }}</td>
        </ng-container>
        <ng-container matColumnDef="status">
          <th mat-header-cell *matHeaderCellDef>وضعیت</th>
          <td mat-cell *matCellDef="let i"><app-status-badge [status]="i.status" /></td>
        </ng-container>
        <ng-container matColumnDef="actions">
          <th mat-header-cell *matHeaderCellDef>چاپ</th>
          <td mat-cell *matCellDef="let i">
            <button mat-icon-button (click)="printInvoice()" aria-label="چاپ"><mat-icon>print</mat-icon></button>
          </td>
        </ng-container>
        <tr mat-header-row *matHeaderRowDef="columns"></tr>
        <tr mat-row *matRowDef="let row; columns: columns"></tr>
      </table>
    </div>
  `,
  styles: [`
    .table-card { background: var(--bizora-bg-surface); border: 1px solid var(--bizora-border-color); border-radius: var(--bizora-radius-md); overflow-x: auto; }
    .full-width-table { width: 100%; background: transparent; }
  `],
})
export class InvoicesPage {
  readonly data = inject(BizoraDataService);
  private readonly snackBar = inject(MatSnackBar);
  readonly columns = ['invoiceNumber', 'customerName', 'issueDate', 'amount', 'status', 'actions'];

  createFromFirstOrder(): void {
    const firstOrder = this.data.orders()[0];
    if (!firstOrder) return;
    const inv = this.data.createInvoiceFromOrder(firstOrder.id);
    if (inv) {
      this.snackBar.open(`فاکتور ${inv.invoiceNumber} صادر شد.`, 'بستن', { duration: 2500 });
    }
  }

  printInvoice(): void {
    window.print();
  }
}
