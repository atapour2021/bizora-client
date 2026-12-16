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
          </div>
        </mat-tab>
        <mat-tab label="کاربران و نقش‌ها">
          <div class="tab-list">
            <div class="row-item"><strong>سارا محمدی</strong><span>مدیر کل</span></div>
            <div class="row-item"><strong>رضا احمدی</strong><span>مدیر انبار</span></div>
          </div>
        </mat-tab>
        <mat-tab label="تنظیمات عمومی">
          <div class="tab-list">
            <mat-slide-toggle [checked]="true">فعال‌سازی ثبت خودکار سفارش از دستیار</mat-slide-toggle>
          </div>
        </mat-tab>
        <mat-tab label="اعلان‌ها">
          <div class="tab-list">
            <mat-slide-toggle [checked]="true">اعلان سفارش جدید</mat-slide-toggle>
            <mat-slide-toggle [checked]="true">هشدار کمبود موجودی</mat-slide-toggle>
          </div>
        </mat-tab>
        <mat-tab label="ظاهر">
          <div class="tab-list">
            <mat-slide-toggle [checked]="themeService.isDark()" (change)="themeService.toggleTheme()">حالت تاریک (Dark Mode)</mat-slide-toggle>
          </div>
        </mat-tab>
        <mat-tab label="ارز و تقویم">
          <div class="tab-grid">
            <mat-form-field appearance="outline"><mat-label>واحد پول</mat-label><mat-select value="toman"><mat-option value="toman">تومان</mat-option><mat-option value="rial">ریال</mat-option></mat-select></mat-form-field>
            <mat-form-field appearance="outline"><mat-label>تقویم</mat-label><mat-select value="jalali"><mat-option value="jalali">شمسی (جلالی)</mat-option><mat-option value="gregorian">میلادی</mat-option></mat-select></mat-form-field>
          </div>
        </mat-tab>
        <mat-tab label="تنظیمات هوش مصنوعی">
          <div class="tab-grid">
            <mat-form-field appearance="outline"><mat-label>لحن پاسخ‌گویی دستیار</mat-label><mat-select value="pro"><mat-option value="pro">حرفه‌ای</mat-option><mat-option value="friendly">صمیمی</mat-option></mat-select></mat-form-field>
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
  readonly themeService = inject(ThemeService);
  readonly loadingService = inject(LoadingService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly http = inject(HttpClient);
  readonly businessName = signal('فروشگاه دیجی‌آرتا');
  readonly phone = signal('021-88776655');
  readonly email = signal('info@digiarta.ir');

  ngOnInit(): void {
    this.http
      .get<{ profile: { businessName: string; phone: string; email: string } }>(`${environment.apiUrl}/settings`)
      .subscribe({
        next: (res) => {
          if (res.profile) {
            this.businessName.set(res.profile.businessName);
            this.phone.set(res.profile.phone);
            this.email.set(res.profile.email);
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
      })
      .subscribe({
        next: () => this.snackBar.open('تنظیمات در سرور ذخیره شد.', 'بستن', { duration: 2500 }),
      });
  }
}
