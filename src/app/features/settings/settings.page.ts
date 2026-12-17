import { HttpClient } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { environment } from '../../../environments/environment';
import { AuthService } from '../../core/services/auth.service';
import { ThemeService } from '../../core/services/theme.service';
import { LoadingService } from '../../core/services/loading.service';
import { ActionSpinnerComponent } from '../../shared/components/action-spinner/action-spinner.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-settings-page',
  standalone: true,
  imports: [FormsModule, MatButtonModule, MatTabsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatSlideToggleModule, ActionSpinnerComponent, PageHeaderComponent],
  template: `
    <app-page-header title="تنظیمات" subtitle="پیکربندی فروشگاه، کاربران، ظاهر و هوش مصنوعی" [breadcrumb]="['بیزورا', 'سیستم', 'تنظیمات']">
      <button mat-flat-button color="primary" (click)="save()" [disabled]="loadingService.isMutating()">
        <app-action-spinner />
        ذخیره تنظیمات
      </button>
    </app-page-header>

    <div class="settings-card">
      <mat-tab-group>
        <mat-tab label="پروفایل کسب‌وکار">
          <div class="tab-grid">
            <mat-form-field appearance="outline"><mat-label>نام کسب‌وکار</mat-label><input matInput [ngModel]="businessName()" (ngModelChange)="businessName.set($event)" /></mat-form-field>
            <mat-form-field appearance="outline"><mat-label>شماره تماس</mat-label><input matInput [ngModel]="phone()" (ngModelChange)="phone.set($event)" /></mat-form-field>
            <mat-form-field appearance="outline"><mat-label>ایمیل</mat-label><input matInput [ngModel]="email()" (ngModelChange)="email.set($event)" /></mat-form-field>
            <mat-form-field appearance="outline"><mat-label>آدرس</mat-label><input matInput [ngModel]="address()" (ngModelChange)="address.set($event)" /></mat-form-field>
          </div>
        </mat-tab>
        <mat-tab label="حساب کاربری">
          <div class="tab-list">
            @if (authService.currentUser(); as u) {
              <div class="row-item"><strong>{{ u.fullName }}</strong><span>{{ u.email }}</span></div>
              <div class="row-item"><strong>نقش کاربری</strong><span>{{ u.role === 'admin' ? 'مدیر کل' : 'مدیر فروشگاه' }}</span></div>
            }
          </div>
        </mat-tab>
        <mat-tab label="تنظیمات عمومی">
          <div class="tab-grid">
            <mat-form-field appearance="outline"><mat-label>مالیات پیش‌فرض (٪)</mat-label><input matInput type="number" [ngModel]="defaultTaxPercent()" (ngModelChange)="defaultTaxPercent.set(+$event)" /></mat-form-field>
            <mat-form-field appearance="outline"><mat-label>تخفیف پیش‌فرض (٪)</mat-label><input matInput type="number" [ngModel]="defaultDiscountPercent()" (ngModelChange)="defaultDiscountPercent.set(+$event)" /></mat-form-field>
            <mat-form-field appearance="outline"><mat-label>پیشوند شماره فاکتور</mat-label><input matInput [ngModel]="invoicePrefix()" (ngModelChange)="invoicePrefix.set($event)" /></mat-form-field>
          </div>
          <div class="tab-list">
            <mat-slide-toggle [checked]="allowNegativeStock()" (change)="allowNegativeStock.set($event.checked)">اجازه ثبت فروش با موجودی منفی</mat-slide-toggle>
          </div>
        </mat-tab>
        <mat-tab label="ظاهر">
          <div class="tab-list">
            <mat-slide-toggle [checked]="themeService.isDark()" (change)="themeService.toggleTheme()">حالت تاریک (Dark Mode)</mat-slide-toggle>
          </div>
        </mat-tab>
        <mat-tab label="ارز و تقویم">
          <div class="tab-grid">
            <mat-form-field appearance="outline"><mat-label>واحد پول</mat-label><mat-select [ngModel]="currency()" (ngModelChange)="currency.set($event)"><mat-option value="toman">تومان</mat-option><mat-option value="rial">ریال</mat-option></mat-select></mat-form-field>
            <mat-form-field appearance="outline"><mat-label>تقویم</mat-label><mat-select [ngModel]="calendar()" (ngModelChange)="calendar.set($event)"><mat-option value="jalali">شمسی (جلالی)</mat-option><mat-option value="gregorian">میلادی</mat-option></mat-select></mat-form-field>
          </div>
        </mat-tab>
        <mat-tab label="تنظیمات هوش مصنوعی">
          <div class="tab-grid">
            <mat-form-field appearance="outline"><mat-label>لحن پاسخ‌گویی دستیار</mat-label><mat-select [ngModel]="aiTone()" (ngModelChange)="aiTone.set($event)"><mat-option value="pro">حرفه‌ای</mat-option><mat-option value="friendly">صمیمی</mat-option></mat-select></mat-form-field>
          </div>
        </mat-tab>
      </mat-tab-group>
    </div>
  `,
  styles: [`
    .settings-card { background: var(--bizora-bg-surface); border: 1px solid var(--bizora-border-color); border-radius: var(--bizora-radius-md); padding: 16px; }
    .tab-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; padding-top: 16px; }
    .tab-list { display: flex; flex-direction: column; gap: 12px; padding-top: 16px; }
    .row-item { display: flex; justify-content: space-between; padding: 10px; border-radius: var(--bizora-radius-sm); background: var(--bizora-bg-subtle); }
  `],
})
export class SettingsPage implements OnInit {
  readonly authService = inject(AuthService);
  readonly themeService = inject(ThemeService);
  readonly loadingService = inject(LoadingService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly http = inject(HttpClient);
  readonly businessName = signal('');
  readonly phone = signal('');
  readonly email = signal('');
  readonly address = signal('');
  readonly defaultTaxPercent = signal(10);
  readonly defaultDiscountPercent = signal(0);
  readonly allowNegativeStock = signal(false);
  readonly invoicePrefix = signal('INV');
  readonly currency = signal('toman');
  readonly calendar = signal('jalali');
  readonly aiTone = signal('pro');

  ngOnInit(): void {
    this.http
      .get<{
        profile?: { businessName: string; phone: string; email: string; address?: string };
        settings?: {
          defaultTaxPercent?: number;
          defaultDiscountPercent?: number;
          allowNegativeStock?: boolean;
          invoicePrefix?: string;
          currency?: string;
          calendar?: string;
          aiTone?: string;
        };
      }>(`${environment.apiUrl}/settings`)
      .subscribe({
        next: (res) => {
          if (res.profile) {
            this.businessName.set(res.profile.businessName);
            this.phone.set(res.profile.phone);
            this.email.set(res.profile.email);
            this.address.set(res.profile.address ?? '');
          }
          if (res.settings) {
            this.defaultTaxPercent.set(res.settings.defaultTaxPercent ?? 10);
            this.defaultDiscountPercent.set(res.settings.defaultDiscountPercent ?? 0);
            this.allowNegativeStock.set(Boolean(res.settings.allowNegativeStock));
            this.invoicePrefix.set(res.settings.invoicePrefix ?? 'INV');
            this.currency.set(res.settings.currency ?? 'toman');
            this.calendar.set(res.settings.calendar ?? 'jalali');
            this.aiTone.set(res.settings.aiTone ?? 'pro');
          }
        },
      });
  }

  save(): void {
    this.http
      .put(`${environment.apiUrl}/settings`, {
        businessName: this.businessName(),
        phone: this.phone(),
        email: this.email(),
        address: this.address(),
        defaultTaxPercent: this.defaultTaxPercent(),
        defaultDiscountPercent: this.defaultDiscountPercent(),
        allowNegativeStock: this.allowNegativeStock(),
        invoicePrefix: this.invoicePrefix(),
        currency: this.currency(),
        calendar: this.calendar(),
        aiTone: this.aiTone(),
      })
      .subscribe({
        next: () => this.snackBar.open('تنظیمات در سرور ذخیره شد.', 'بستن', { duration: 2500 }),
      });
  }
}
