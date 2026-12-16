import { Component } from '@angular/core';
import { PagePlaceholderComponent } from '../../shared/components/page-placeholder/page-placeholder.component';

@Component({
  selector: 'app-sales-page',
  standalone: true,
  imports: [PagePlaceholderComponent],
  template: `
    <app-page-placeholder
      title="فروش و سفارش‌ها"
      icon="shopping_cart"
      [breadcrumb]="['بیزورا', 'عملیات', 'فروش و سفارش‌ها']"
      description="مدیریت سفارش‌های ثبت‌شده، پیگیری وضعیت ارسال و گزارش تراکنش‌های فروش."
    />
  `,
})
export class SalesPage {}
