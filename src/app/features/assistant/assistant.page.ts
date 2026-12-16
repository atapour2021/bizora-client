import { Component } from '@angular/core';
import { PagePlaceholderComponent } from '../../shared/components/page-placeholder/page-placeholder.component';

@Component({
  selector: 'app-assistant-page',
  standalone: true,
  imports: [PagePlaceholderComponent],
  template: `
    <app-page-placeholder
      title="دستیار فروش هوشمند"
      icon="auto_awesome"
      [breadcrumb]="['بیزورا', 'نمای کلی', 'دستیار فروش هوشمند']"
      description="گفتگو با دستیار هوشمند برای تحلیل فروش، پیشنهاد تأمین کالا و پاسخگویی به پرسش‌های کسب‌وکار."
    />
  `,
})
export class AssistantPage {}
