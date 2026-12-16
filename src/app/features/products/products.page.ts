import { Component } from '@angular/core';
import { PagePlaceholderComponent } from '../../shared/components/page-placeholder/page-placeholder.component';

@Component({
  selector: 'app-products-page',
  standalone: true,
  imports: [PagePlaceholderComponent],
  template: `
    <app-page-placeholder
      title="محصولات"
      icon="inventory_2"
      [breadcrumb]="['بیزورا', 'عملیات', 'محصولات']"
      description="کاتالوگ محصولات، قیمت‌گذاری به تومان و مدیریت دسته‌بندی‌ها."
    />
  `,
})
export class ProductsPage {}
