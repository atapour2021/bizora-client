import { Component } from '@angular/core';
import { PagePlaceholderComponent } from '../../shared/components/page-placeholder/page-placeholder.component';

@Component({
  selector: 'app-content-studio-page',
  standalone: true,
  imports: [PagePlaceholderComponent],
  template: `
    <app-page-placeholder
      title="استودیوی تولید محتوا"
      icon="edit_note"
      [breadcrumb]="['بیزورا', 'هوش تجاری', 'استودیوی تولید محتوا']"
      description="تولید هوشمند توضیحات محصول، کپشن شبکه‌های اجتماعی و متن‌های تبلیغاتی."
    />
  `,
})
export class ContentStudioPage {}
