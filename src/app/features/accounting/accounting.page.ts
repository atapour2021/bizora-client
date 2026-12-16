import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';
import * as Highcharts from 'highcharts';
import { environment } from '../../../environments/environment';
import { ChartContainerComponent } from '../../shared/components/chart-container/chart-container.component';
import { KpiCardComponent } from '../../shared/components/kpi-card/kpi-card.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { ResponsiveDataViewComponent } from '../../shared/components/responsive-data-view/responsive-data-view.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { TomanPipe } from '../../shared/pipes/toman.pipe';

interface AccountingOverview {
  pnl: { totalRevenue: number; cogs: number; totalDiscounts: number; grossProfit: number; netProfit: number };
  cashFlow: { cashInflow: number; receivables: number; inventoryAsset: number };
  accounts: Array<{ code: string; name: string; category: string; balance: number }>;
  journalEntries: Array<{
    id: string;
    date: string;
    reference: string;
    description: string;
    debitAccount: string;
    creditAccount: string;
    amount: number;
  }>;
  receivableInvoices: Array<{
    id: string;
    invoiceNumber: string;
    customerName: string;
    dueDate: string;
    total: number;
    paid: number;
    remaining: number;
    status: string;
  }>;
  schemaNote: string;
}

@Component({
  selector: 'app-accounting-page',
  standalone: true,
  imports: [
    JsonPipe,
    FormsModule,
    MatButtonModule,
    MatIconModule,
    MatTabsModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    PageHeaderComponent,
    KpiCardComponent,
    ChartContainerComponent,
    ResponsiveDataViewComponent,
    StatusBadgeComponent,
    TomanPipe,
  ],
  template: `
    <app-page-header
      title="حسابداری و گزارش‌های مالی"
      subtitle="سرفصل حساب‌ها، اسناد خودکار، سود و زیان، جریان نقدینگی و اسکن هوشمند رسید"
      [breadcrumb]="['بیزورا', 'عملیات', 'حسابداری و مالی']"
    />

    <div class="kpi-row">
      <app-kpi-card label="درآمد کل" [value]="overview().pnl.totalRevenue | toman" icon="payments" />
      <app-kpi-card label="سود خالص" [value]="overview().pnl.netProfit | toman" icon="savings" />
      <app-kpi-card label="ورودی نقدی" [value]="overview().cashFlow.cashInflow | toman" icon="account_balance" />
      <app-kpi-card label="حساب‌های دریافتنی" [value]="overview().cashFlow.receivables | toman" icon="receipt_long" />
    </div>

    <mat-tab-group>
      <mat-tab label="سود و زیان و جریان نقد">
        <div class="tab-body">
          <app-chart-container
            title="خلاصه عملکرد مالی (تومان)"
            subtitle="مقایسه درآمد، بهای تمام‌شده، سود خالص و دریافتنی‌ها"
            [height]="280"
            [options]="pnlChart()"
          />
        </div>
      </mat-tab>

      <mat-tab label="سرفصل حساب‌ها">
        <div class="tab-body">
          <app-responsive-data-view [items]="overview().accounts" emptyTitle="حسابی یافت نشد" icon="account_tree">
            <ng-template #mobileCard let-a>
              <div class="bizora-mobile-card">
                <div class="bmc-head">
                  <span class="bmc-title">{{ a.code }} — {{ a.name }}</span>
                  <span class="bmc-amount">{{ a.balance | toman }}</span>
                </div>
                <div class="bmc-meta"><span>گروه: {{ a.category }}</span></div>
              </div>
            </ng-template>
            <table desktopTable mat-table [dataSource]="overview().accounts" class="full-width-table">
              <ng-container matColumnDef="code"><th mat-header-cell *matHeaderCellDef>کد</th><td mat-cell *matCellDef="let a">{{ a.code }}</td></ng-container>
              <ng-container matColumnDef="name"><th mat-header-cell *matHeaderCellDef>عنوان حساب</th><td mat-cell *matCellDef="let a">{{ a.name }}</td></ng-container>
              <ng-container matColumnDef="category"><th mat-header-cell *matHeaderCellDef>گروه</th><td mat-cell *matCellDef="let a">{{ a.category }}</td></ng-container>
              <ng-container matColumnDef="balance"><th mat-header-cell *matHeaderCellDef>مانده</th><td mat-cell *matCellDef="let a">{{ a.balance | toman }}</td></ng-container>
              <tr mat-header-row *matHeaderRowDef="accountCols"></tr>
              <tr mat-row *matRowDef="let row; columns: accountCols"></tr>
            </table>
          </app-responsive-data-view>
        </div>
      </mat-tab>

      <mat-tab label="اسناد حسابداری خودکار">
        <div class="tab-body">
          <app-responsive-data-view [items]="overview().journalEntries" emptyTitle="سندی ثبت نشده است" emptyIcon="menu_book">
            <ng-template #mobileCard let-j>
              <div class="bizora-mobile-card">
                <div class="bmc-head">
                  <span class="bmc-title">{{ j.reference }}</span>
                  <span class="bmc-amount">{{ j.amount | toman }}</span>
                </div>
                <div class="bmc-meta">
                  <span>{{ j.description }}</span>
                  <span>بدهکار: {{ j.debitAccount }}</span>
                  <span>بستانکار: {{ j.creditAccount }}</span>
                </div>
              </div>
            </ng-template>
            <table desktopTable mat-table [dataSource]="overview().journalEntries" class="full-width-table">
              <ng-container matColumnDef="date"><th mat-header-cell *matHeaderCellDef>تاریخ</th><td mat-cell *matCellDef="let j">{{ j.date }}</td></ng-container>
              <ng-container matColumnDef="reference"><th mat-header-cell *matHeaderCellDef>مرجع</th><td mat-cell *matCellDef="let j">{{ j.reference }}</td></ng-container>
              <ng-container matColumnDef="debitAccount"><th mat-header-cell *matHeaderCellDef>بدهکار</th><td mat-cell *matCellDef="let j">{{ j.debitAccount }}</td></ng-container>
              <ng-container matColumnDef="creditAccount"><th mat-header-cell *matHeaderCellDef>بستانکار</th><td mat-cell *matCellDef="let j">{{ j.creditAccount }}</td></ng-container>
              <ng-container matColumnDef="amount"><th mat-header-cell *matHeaderCellDef>مبلغ</th><td mat-cell *matCellDef="let j">{{ j.amount | toman }}</td></ng-container>
              <tr mat-header-row *matHeaderRowDef="journalCols"></tr>
              <tr mat-row *matRowDef="let row; columns: journalCols"></tr>
            </table>
          </app-responsive-data-view>
        </div>
      </mat-tab>

      <mat-tab label="حساب‌های دریافتنی">
        <div class="tab-body">
          <app-responsive-data-view [items]="overview().receivableInvoices" emptyTitle="فاکتور معوقه‌ای وجود ندارد" emptyIcon="check_circle">
            <ng-template #mobileCard let-r>
              <div class="bizora-mobile-card">
                <div class="bmc-head">
                  <span class="bmc-title">{{ r.invoiceNumber }} — {{ r.customerName }}</span>
                  <app-status-badge [status]="r.status" />
                </div>
                <div class="bmc-meta"><span>سررسید: {{ r.dueDate }}</span></div>
                <div class="bmc-foot">
                  <span class="bmc-amount">مانده: {{ r.remaining | toman }}</span>
                </div>
              </div>
            </ng-template>
            <table desktopTable mat-table [dataSource]="overview().receivableInvoices" class="full-width-table">
              <ng-container matColumnDef="invoiceNumber"><th mat-header-cell *matHeaderCellDef>فاکتور</th><td mat-cell *matCellDef="let r">{{ r.invoiceNumber }}</td></ng-container>
              <ng-container matColumnDef="customerName"><th mat-header-cell *matHeaderCellDef>مشتری</th><td mat-cell *matCellDef="let r">{{ r.customerName }}</td></ng-container>
              <ng-container matColumnDef="remaining"><th mat-header-cell *matHeaderCellDef>مانده بدهی</th><td mat-cell *matCellDef="let r">{{ r.remaining | toman }}</td></ng-container>
              <ng-container matColumnDef="status"><th mat-header-cell *matHeaderCellDef>وضعیت</th><td mat-cell *matCellDef="let r"><app-status-badge [status]="r.status" /></td></ng-container>
              <tr mat-header-row *matHeaderRowDef="recCols"></tr>
              <tr mat-row *matRowDef="let row; columns: recCols"></tr>
            </table>
          </app-responsive-data-view>
        </div>
      </mat-tab>

      <mat-tab label="اسکن هوشمند رسید (OCR)">
        <div class="tab-body">
          <div class="ocr-card">
            <h3>استخراج پیش‌نویس رسید و فاکتور خرید</h3>
            <div class="ocr-form">
              <input type="file" accept="image/*" (change)="onFileSelected($event)" />
              <mat-form-field appearance="outline" class="full">
                <mat-label>متن یا توضیح رسید (اختیاری)</mat-label>
                <input matInput [ngModel]="ocrHint()" (ngModelChange)="ocrHint.set($event)" />
              </mat-form-field>
              <button mat-flat-button color="primary" type="button" (click)="runOcr()" [disabled]="ocrLoading()">
                <mat-icon>document_scanner</mat-icon>
                {{ ocrLoading() ? 'در حال پردازش...' : 'تحلیل رسید' }}
              </button>
            </div>
            @if (ocrDraft(); as d) {
              <pre class="ocr-result">{{ d | json }}</pre>
            }
          </div>
        </div>
      </mat-tab>
    </mat-tab-group>
  `,
  styles: [`
    .kpi-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 12px; margin-bottom: 16px; }
    .tab-body { padding-top: 16px; }
    .ocr-card { background: var(--bizora-bg-surface); border: 1px solid var(--bizora-border-color); border-radius: var(--bizora-radius-md); padding: 16px; }
    .ocr-form { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; .full { flex: 1; min-width: 220px; } }
    .ocr-result { margin-top: 14px; padding: 12px; border-radius: var(--bizora-radius-sm); background: var(--bizora-bg-subtle); direction: ltr; text-align: left; overflow-x: auto; font-size: 0.8rem; }
  `],
})
export class AccountingPage implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly snackBar = inject(MatSnackBar);

  readonly accountCols = ['code', 'name', 'category', 'balance'];
  readonly journalCols = ['date', 'reference', 'debitAccount', 'creditAccount', 'amount'];
  readonly recCols = ['invoiceNumber', 'customerName', 'remaining', 'status'];

  readonly overview = signal<AccountingOverview>({
    pnl: { totalRevenue: 0, cogs: 0, totalDiscounts: 0, grossProfit: 0, netProfit: 0 },
    cashFlow: { cashInflow: 0, receivables: 0, inventoryAsset: 0 },
    accounts: [],
    journalEntries: [],
    receivableInvoices: [],
    schemaNote: '',
  });

  readonly selectedFileName = signal('receipt.jpg');
  readonly ocrHint = signal('');
  readonly ocrLoading = signal(false);
  readonly ocrDraft = signal<Record<string, unknown> | null>(null);

  readonly pnlChart = computed<Highcharts.Options>(() => {
    const p = this.overview().pnl;
    const c = this.overview().cashFlow;
    return {
      chart: { type: 'column' },
      xAxis: { categories: ['درآمد کل', 'بهای تمام‌شده', 'سود خالص', 'ورودی نقد', 'دریافتنی‌ها'] },
      series: [{
        name: 'تومان',
        type: 'column',
        color: '#5b4df7',
        data: [p.totalRevenue, p.cogs, p.netProfit, c.cashInflow, c.receivables],
      }],
    };
  });

  ngOnInit(): void {
    this.http.get<AccountingOverview>(`${environment.apiUrl}/accounting/overview`).subscribe({
      next: (res) => this.overview.set(res),
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) this.selectedFileName.set(file.name);
  }

  runOcr(): void {
    this.ocrLoading.set(true);
    this.http
      .post<{ draft: Record<string, unknown> }>(`${environment.apiUrl}/accounting/ocr`, {
        fileName: this.selectedFileName(),
        rawTextHint: this.ocrHint(),
      })
      .subscribe({
        next: (res) => {
          this.ocrDraft.set(res.draft);
          this.ocrLoading.set(false);
          this.snackBar.open('پیش‌نویس رسید آماده بررسی است (ثبت خودکار انجام نشد).', 'بستن', { duration: 3000 });
        },
        error: () => this.ocrLoading.set(false),
      });
  }
}
