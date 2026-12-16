import { Component } from '@angular/core';
import { PagePlaceholderComponent } from '../../shared/components/page-placeholder/page-placeholder.component';

@Component({
  selector: 'app-inventory-page',
  standalone: true,
  imports: [PagePlaceholderComponent],
  template: `
    <app-page-placeholder
      title="انبار"
      icon="warehouse"
      [breadcrumb]="['بیزورا', 'عملیات', 'انبار']"
      description="کنترل موجودی کالاها، هشدار اتمام موجودی و گردش انبار."
    />
  `,
})
export class InventoryPage {}
