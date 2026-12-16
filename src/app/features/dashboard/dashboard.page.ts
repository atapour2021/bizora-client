import { Component } from '@angular/core';
import { PagePlaceholderComponent } from '../../shared/components/page-placeholder/page-placeholder.component';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [PagePlaceholderComponent],
  template: `
    <app-page-placeholder
      title="داشبورد"
      icon="dashboard"
      [breadcrumb]="['بیزورا', 'نمای کلی', 'داشبورد']"
      description="خلاصه عملکرد کسب‌وکار، شاخص‌های کلیدی فروش (به تومان) و نمودارهای تحلیلی در این بخش نمایش داده می‌شوند."
    />
  `,
})
export class DashboardPage {}
