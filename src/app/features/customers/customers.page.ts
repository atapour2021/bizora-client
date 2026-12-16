import { Component } from '@angular/core';
import { PagePlaceholderComponent } from '../../shared/components/page-placeholder/page-placeholder.component';

@Component({
  selector: 'app-customers-page',
  standalone: true,
  imports: [PagePlaceholderComponent],
  template: `
    <app-page-placeholder
      title="مشتریان"
      icon="group"
      [breadcrumb]="['بیزورا', 'عملیات', 'مشتریان']"
      description="پرونده مشتریان، تاریخچه خریدها و دسته‌بندی مشتریان وفادار."
    />
  `,
})
export class CustomersPage {}
