import { Component } from '@angular/core';
import { PagePlaceholderComponent } from '../../shared/components/page-placeholder/page-placeholder.component';

@Component({
  selector: 'app-analytics-page',
  standalone: true,
  imports: [PagePlaceholderComponent],
  template: `
    <app-page-placeholder
      title="تحلیل و گزارش فروش"
      icon="analytics"
      [breadcrumb]="['بیزورا', 'هوش تجاری', 'تحلیل و گزارش فروش']"
      description="نمودارهای پیشرفته تحلیل فروش، مقایسه دوره‌ای و پیش‌بینی روندها."
    />
  `,
})
export class AnalyticsPage {}
