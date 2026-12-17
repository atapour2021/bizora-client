import { DecimalPipe } from '@angular/common';
import { Component, OnInit, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';
import { AuthService } from '../../core/services/auth.service';
import { SubscriptionService } from '../../core/services/subscription.service';
import { ActionSpinnerComponent } from '../../shared/components/action-spinner/action-spinner.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { ResponsiveDataViewComponent } from '../../shared/components/responsive-data-view/responsive-data-view.component';
import { TomanPipe } from '../../shared/pipes/toman.pipe';

@Component({
  selector: 'app-plans-page',
  standalone: true,
  imports: [
    DecimalPipe,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    MatTabsModule,
    MatTableModule,
    ActionSpinnerComponent,
    PageHeaderComponent,
    ResponsiveDataViewComponent,
    TomanPipe,
  ],
  template: `
    <app-page-header
      title="پلن‌ها و اعتبار هوش مصنوعی"
      subtitle="مدیریت اشتراک، مشاهده مصرف توکن AI و شارژ اعتبار"
      [breadcrumb]="['بیزورا', 'سیستم', 'پلن‌ها و اشتراک']"
    />

    @if (subService.mySubscription(); as me) {
      <div class="quota-banner" [class.warning]="me.needsRecharge">
        <div class="qb-top">
          <div>
            <strong>پلن فعلی: {{ me.plan.name }}</strong>
            <span>مصرف توکن: {{ me.tokensUsed | number }} از {{ me.totalLimit | number }} ({{ me.usagePercent }}٪)</span>
          </div>
          <div class="qb-actions">
            <button mat-stroked-button color="primary" type="button" (click)="recharge(50000)">
              <app-action-spinner />
              شارژ +۵۰,۰۰۰ توکن
            </button>
            <button mat-flat-button color="primary" type="button" (click)="recharge(200000)">
              <app-action-spinner />
              شارژ +۲۰۰,۰۰۰ توکن
            </button>
          </div>
        </div>
        <mat-progress-bar mode="determinate" [value]="me.usagePercent" />
      </div>
    }

      @if (subService.myWallet(); as w) {
        <div class="wallet-card">
          <div class="qb-top">
            <div>
              <strong>کیف پول من</strong>
              <span class="wallet-balance">{{ w.wallet.balanceToman | toman }}</span>
            </div>
            <div class="qb-actions">
              <button mat-stroked-button color="primary" type="button" (click)="chargeWallet(500000)">
                <app-action-spinner />
                شارژ +۵۰۰,۰۰۰ تومان
              </button>
              <button mat-flat-button color="primary" type="button" (click)="chargeWallet(1000000)">
                <app-action-spinner />
                شارژ +۱,۰۰۰,۰۰۰ تومان
              </button>
            </div>
          </div>
        </div>
      }

      <mat-tab-group>
      <mat-tab label="پلن‌های اشتراک">
        <div class="plans-grid">
          @for (plan of subService.plans(); track plan.id) {
            <div class="plan-card" [class.active]="subService.mySubscription()?.plan?.code === plan.code">
              <div class="plan-head">
                <h3>{{ plan.name }}</h3>
                <div class="plan-price">
                  {{ plan.priceToman === 0 ? 'رایگان' : (plan.priceToman | toman) }}
                  @if (plan.priceToman > 0) {
                    <span>/ ماهانه</span>
                  }
                </div>
              </div>
              <ul class="plan-features">
                <li><mat-icon>check_circle</mat-icon> {{ plan.monthlyTokenLimit | number }} توکن AI ماهانه</li>
                <li><mat-icon>check_circle</mat-icon> {{ plan.monthlyImageLimit >= 9999 ? 'نامحدود' : plan.monthlyImageLimit }} تصویر AI ماهانه</li>
                <li><mat-icon>check_circle</mat-icon> تا {{ plan.maxProducts | number }} محصول و {{ plan.maxWarehouses }} انبار</li>
                <li><mat-icon>{{ plan.features.accounting ? 'check_circle' : 'cancel' }}</mat-icon> حسابداری و گزارش مالی</li>
                <li><mat-icon>{{ plan.features.ocr ? 'check_circle' : 'cancel' }}</mat-icon> اسکن هوشمند رسید (OCR)</li>
              </ul>
              <button
                mat-flat-button
                color="primary"
                type="button"
                [disabled]="subService.mySubscription()?.plan?.code === plan.code"
                (click)="upgrade(plan.code)"
              >
                {{ subService.mySubscription()?.plan?.code === plan.code ? 'پلن فعال شما' : 'انتخاب و فعال‌سازی' }}
              </button>
            </div>
          }
        </div>
      </mat-tab>

      @if (isAdmin()) {
        <mat-tab label="مدیریت کیف پول کاربران (ادمین)">
          <div class="tab-body">
            <app-responsive-data-view [items]="subService.adminWallets()" emptyTitle="کیف پولی یافت نشد" emptyIcon="account_balance_wallet">
              <ng-template #mobileCard let-w>
                <div class="bizora-mobile-card">
                  <div class="bmc-head">
                    <span class="bmc-title">{{ w.fullName }} ({{ w.role }})</span>
                    <span class="bmc-amount">{{ w.balanceToman | toman }}</span>
                  </div>
                  <div class="bmc-meta"><span>{{ w.email }}</span></div>
                  <div class="bmc-foot">
                    <button mat-stroked-button color="primary" type="button" (click)="adminAdjust(w.userId, 500000)">+۵۰۰,۰۰۰ تومان</button>
                    <button mat-stroked-button color="warn" type="button" (click)="adminAdjust(w.userId, -100000)">-۱۰۰,۰۰۰ تومان</button>
                  </div>
                </div>
              </ng-template>
              <table desktopTable mat-table [dataSource]="subService.adminWallets()" class="full-width-table">
                <ng-container matColumnDef="fullName"><th mat-header-cell *matHeaderCellDef>نام</th><td mat-cell *matCellDef="let w">{{ w.fullName }}</td></ng-container>
                <ng-container matColumnDef="email"><th mat-header-cell *matHeaderCellDef>ایمیل</th><td mat-cell *matCellDef="let w">{{ w.email }}</td></ng-container>
                <ng-container matColumnDef="role"><th mat-header-cell *matHeaderCellDef>نقش</th><td mat-cell *matCellDef="let w">{{ w.role }}</td></ng-container>
                <ng-container matColumnDef="balance"><th mat-header-cell *matHeaderCellDef>موجودی</th><td mat-cell *matCellDef="let w">{{ w.balanceToman | toman }}</td></ng-container>
                <ng-container matColumnDef="actions">
                  <th mat-header-cell *matHeaderCellDef>تعدیل</th>
                  <td mat-cell *matCellDef="let w">
                    <button mat-stroked-button color="primary" type="button" (click)="adminAdjust(w.userId, 500000)">+۵۰۰,۰۰۰</button>
                    <button mat-stroked-button color="warn" type="button" (click)="adminAdjust(w.userId, -100000)">-۱۰۰,۰۰۰</button>
                  </td>
                </ng-container>
                <tr mat-header-row *matHeaderRowDef="walletCols"></tr>
                <tr mat-row *matRowDef="let row; columns: walletCols"></tr>
              </table>
            </app-responsive-data-view>
          </div>
        </mat-tab>

        <mat-tab label="مدیریت مصرف کاربران (ادمین)">
          <div class="tab-body">
            <app-responsive-data-view [items]="subService.adminUsage()" emptyTitle="کاربری یافت نشد" emptyIcon="group">
              <ng-template #mobileCard let-u>
                <div class="bizora-mobile-card">
                  <div class="bmc-head">
                    <span class="bmc-title">{{ u.fullName }} ({{ u.role }})</span>
                    <span class="bmc-amount">{{ u.planName }}</span>
                  </div>
                  <div class="bmc-meta">
                    <span>{{ u.email }}</span>
                    <span>مصرف: {{ u.tokensUsed | number }} / {{ u.tokenLimit | number }}</span>
                  </div>
                  <div class="bmc-foot">
                    <button mat-stroked-button color="primary" type="button" (click)="adminRecharge(u.userId)">
                      شارژ +۵۰,۰۰۰ توکن
                    </button>
                  </div>
                </div>
              </ng-template>
              <table desktopTable mat-table [dataSource]="subService.adminUsage()" class="full-width-table">
                <ng-container matColumnDef="fullName"><th mat-header-cell *matHeaderCellDef>نام</th><td mat-cell *matCellDef="let u">{{ u.fullName }}</td></ng-container>
                <ng-container matColumnDef="email"><th mat-header-cell *matHeaderCellDef>ایمیل</th><td mat-cell *matCellDef="let u">{{ u.email }}</td></ng-container>
                <ng-container matColumnDef="role"><th mat-header-cell *matHeaderCellDef>نقش</th><td mat-cell *matCellDef="let u">{{ u.role }}</td></ng-container>
                <ng-container matColumnDef="planName"><th mat-header-cell *matHeaderCellDef>پلن</th><td mat-cell *matCellDef="let u">{{ u.planName }}</td></ng-container>
                <ng-container matColumnDef="tokens"><th mat-header-cell *matHeaderCellDef>مصرف توکن</th><td mat-cell *matCellDef="let u">{{ u.tokensUsed | number }} / {{ u.tokenLimit | number }}</td></ng-container>
                <ng-container matColumnDef="actions">
                  <th mat-header-cell *matHeaderCellDef>شارژ</th>
                  <td mat-cell *matCellDef="let u">
                    <button mat-stroked-button color="primary" type="button" (click)="adminRecharge(u.userId)">+۵۰,۰۰۰ توکن</button>
                  </td>
                </ng-container>
                <tr mat-header-row *matHeaderRowDef="adminCols"></tr>
                <tr mat-row *matRowDef="let row; columns: adminCols"></tr>
              </table>
            </app-responsive-data-view>
          </div>
        </mat-tab>
      }
    </mat-tab-group>
  `,
  styles: [`
    .quota-banner, .wallet-card { background: var(--bizora-bg-surface); border: 1px solid var(--bizora-border-color); border-radius: var(--bizora-radius-md); padding: 16px; margin-bottom: 16px; &.warning { border-color: #f59e0b; } }
    .wallet-balance { font-size: 1.05rem; font-weight: 700; color: var(--bizora-primary) !important; }
    .qb-top { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 10px; strong { display: block; font-size: 0.95rem; } span { font-size: 0.8rem; color: var(--bizora-text-secondary); } }
    .qb-actions { display: flex; gap: 8px; flex-wrap: wrap; }
    .plans-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; padding-top: 16px; @media (max-width: 900px) { grid-template-columns: 1fr; } }
    .plan-card { background: var(--bizora-bg-surface); border: 1px solid var(--bizora-border-color); border-radius: var(--bizora-radius-md); padding: 20px; display: flex; flex-direction: column; gap: 14px; &.active { border: 2px solid var(--bizora-primary); } }
    .plan-head { h3 { margin: 0 0 6px; font-size: 1.05rem; } }
    .plan-price { font-size: 1.25rem; font-weight: 700; color: var(--bizora-primary); span { font-size: 0.78rem; color: var(--bizora-text-secondary); font-weight: 400; } }
    .plan-features { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 8px; flex: 1; li { display: flex; align-items: center; gap: 8px; font-size: 0.84rem; mat-icon { font-size: 18px; width: 18px; height: 18px; color: var(--bizora-primary); } } }
    .tab-body { padding-top: 16px; }
  `],
})
export class PlansPage implements OnInit {
  readonly subService = inject(SubscriptionService);
  private readonly authService = inject(AuthService);
  private readonly snackBar = inject(MatSnackBar);

  readonly adminCols = ['fullName', 'email', 'role', 'planName', 'tokens', 'actions'];
  readonly walletCols = ['fullName', 'email', 'role', 'balance', 'actions'];
  readonly isAdmin = computed(() => this.authService.currentUser()?.role === 'admin');

  ngOnInit(): void {
    this.subService.loadPlans();
    this.subService.loadMySubscription();
    this.subService.loadMyWallet();
    if (this.isAdmin()) {
      this.subService.loadAdminUsage();
      this.subService.loadAdminWallets();
    }
  }

  upgrade(code: 'starter' | 'pro' | 'enterprise'): void {
    this.subService.upgradePlan(code).subscribe({
      next: (res) => {
        this.subService.mySubscription.set(res);
        this.snackBar.open('پلن اشتراک با موفقیت تغییر کرد.', 'بستن', { duration: 2500 });
      },
    });
  }

  recharge(tokens: number): void {
    this.subService.rechargeTokens(tokens).subscribe({
      next: (res) => {
        this.subService.mySubscription.set(res);
        this.snackBar.open('اعتبار توکن با موفقیت شارژ شد.', 'بستن', { duration: 2500 });
      },
    });
  }

  chargeWallet(amountToman: number): void {
    this.subService.chargeWallet(amountToman).subscribe({
      next: (res) => {
        this.subService.myWallet.set(res);
        this.snackBar.open('کیف پول با موفقیت شارژ شد.', 'بستن', { duration: 2500 });
      },
    });
  }

  adminAdjust(userId: string, amountToman: number): void {
    this.subService.adminAdjustWallet(userId, amountToman).subscribe({
      next: () => {
        this.subService.loadAdminWallets();
        this.snackBar.open('موجودی کیف پول کاربر به‌روزرسانی شد.', 'بستن', { duration: 2500 });
      },
    });
  }

  adminRecharge(userId: string): void {
    this.subService.adminRechargeUser(userId, 50000).subscribe({
      next: () => {
        this.subService.loadAdminUsage();
        this.snackBar.open('۵۰,۰۰۰ توکن برای کاربر شارژ شد.', 'بستن', { duration: 2500 });
      },
    });
  }
}
