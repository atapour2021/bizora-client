import { Component } from '@angular/core';
import { PagePlaceholderComponent } from '../../shared/components/page-placeholder/page-placeholder.component';

@Component({
  selector: 'app-quotations-page',
  standalone: true,
  imports: [PagePlaceholderComponent],
  template: `
    <app-page-placeholder
      title="پیش‌فاکتور و فاکتور"
      icon="receipt_long"
      [breadcrumb]="['بیزورا', 'عملیات', 'پیش‌فاکتور و فاکتور']"
      description="صدور پیش‌فاکتور، تبدیل به فاکتور رسمی و پیگیری وضعیت پرداخت‌ها."
    />
  `,
})
export class QuotationsPage {}
