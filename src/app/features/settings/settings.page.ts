import { Component } from '@angular/core';
import { PagePlaceholderComponent } from '../../shared/components/page-placeholder/page-placeholder.component';

@Component({
  selector: 'app-settings-page',
  standalone: true,
  imports: [PagePlaceholderComponent],
  template: `
    <app-page-placeholder
      title="تنظیمات"
      icon="settings"
      [breadcrumb]="['بیزورا', 'سیستم', 'تنظیمات']"
      description="تنظیمات فروشگاه، حساب کاربری، سطوح دسترسی و یکپارچه‌سازی‌ها."
    />
  `,
})
export class SettingsPage {}
