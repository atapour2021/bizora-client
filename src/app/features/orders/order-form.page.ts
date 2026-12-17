import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { SalesChannel } from '../../core/models/business.model';
import { BizoraDataService } from '../../core/services/bizora-data.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { TomanPipe } from '../../shared/pipes/toman.pipe';

@Component({
  selector: 'app-order-form-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, MatButtonModule, MatFormFieldModule, MatInputModule, MatSelectModule, PageHeaderComponent, TomanPipe],
  template: `
    <app-page-header
      [title]="isEdit() ? 'ویرایش سفارش' : 'ثبت سفارش جدید'"
      [breadcrumb]="['بیزورا', 'سفارش‌ها', isEdit() ? 'ویرایش' : 'جدید']"
    >
      <a mat-stroked-button routerLink="/orders">انصراف</a>
    </app-page-header>

    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="form-card">
      <div class="form-grid">
        <mat-form-field appearance="outline">
          <mat-label>مشتری</mat-label>
          <mat-select formControlName="customerId">
            @for (c of data.customers(); track c.id) {
              <mat-option [value]="c.id">{{ c.name }}</mat-option>
            }
          </mat-select>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>محصول</mat-label>
          <mat-select formControlName="productId">
            @for (p of data.products(); track p.id) {
              <mat-option [value]="p.id">{{ p.name }} ({{ p.sellingPrice | toman }})</mat-option>
            }
          </mat-select>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>تعداد</mat-label>
          <input matInput type="number" formControlName="quantity" min="1" />
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>کانال فروش</mat-label>
          <mat-select formControlName="channel">
            <mat-option value="website">وب‌سایت</mat-option>
            <mat-option value="instagram">اینستاگرام</mat-option>
            <mat-option value="ai_assistant">دستیار هوشمند</mat-option>
            <mat-option value="in_person">حضوری</mat-option>
            <mat-option value="phone">تلفنی</mat-option>
          </mat-select>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>تخفیف (تومان)</mat-label>
          <input matInput type="number" formControlName="discount" min="0" />
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>هزینه ارسال (تومان)</mat-label>
          <input matInput type="number" formControlName="shipping" min="0" />
        </mat-form-field>
      </div>

      <div class="total-bar">
        <span>جمع کل قابل پرداخت:</span>
        <strong>{{ calculatedTotal() | toman }}</strong>
      </div>

      <div class="form-actions">
        <button mat-flat-button color="primary" type="submit" [disabled]="form.invalid">
          {{ isEdit() ? 'ذخیره تغییرات' : 'ثبت سفارش' }}
        </button>
      </div>
    </form>
  `,
  styles: [`
    .form-card { background: var(--bizora-bg-surface); border: 1px solid var(--bizora-border-color); border-radius: var(--bizora-radius-md); padding: 20px; }
    .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; }
    .total-bar { display: flex; justify-content: space-between; align-items: center; padding: 14px; border-radius: var(--bizora-radius-sm); background: var(--bizora-bg-subtle); margin: 16px 0; strong { color: var(--bizora-primary); font-size: 1.05rem; } }
    .form-actions { display: flex; justify-content: flex-end; }
  `],
})
export class OrderFormPage implements OnInit {
  readonly data = inject(BizoraDataService);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  readonly id = input<string>();
  readonly isEdit = computed(() => Boolean(this.id()));

  readonly form = this.fb.nonNullable.group({
    customerId: ['', Validators.required],
    productId: ['', Validators.required],
    quantity: [1, [Validators.required, Validators.min(1)]],
    channel: ['website' as SalesChannel, Validators.required],
    discount: [0, Validators.min(0)],
    shipping: [0, Validators.min(0)],
  });

  readonly tick = signal(0);

  ngOnInit(): void {
    this.form.valueChanges.subscribe(() => this.tick.update((v) => v + 1));
    const existing = this.data.orders().find((o) => o.id === this.id());
    if (existing) {
      this.form.patchValue({
        customerId: existing.customerId,
        productId: existing.items[0]?.productId ?? '',
        quantity: existing.items[0]?.quantity ?? 1,
        channel: existing.channel,
        discount: existing.discount,
        shipping: existing.shipping,
      });
    }
  }

  calculatedTotal(): number {
    this.tick();
    const val = this.form.getRawValue();
    const prod = this.data.products().find((p) => p.id === val.productId);
    const base = (prod?.sellingPrice ?? 0) * (val.quantity || 1);
    return Math.max(0, base - (val.discount || 0) + (val.shipping || 0));
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const val = this.form.getRawValue();
    const customer = this.data.customers().find((c) => c.id === val.customerId);
    const product = this.data.products().find((p) => p.id === val.productId);
    if (!customer || !product) return;

    const todayFa = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());

    if (this.isEdit() && this.id()) {
      this.data.updateOrder(this.id()!, {
        customerId: customer.id,
        customerName: customer.name,
        channel: val.channel,
        items: [{ productId: product.id, productName: product.name, quantity: val.quantity, unitPrice: product.sellingPrice, discount: val.discount }],
        discount: val.discount,
        shipping: val.shipping,
      });
      this.snackBar.open('سفارش ویرایش شد.', 'بستن', { duration: 2500 });
    } else {
      this.data.addOrder({
        customerId: customer.id,
        customerName: customer.name,
        date: todayFa,
        channel: val.channel,
        orderStatus: 'pending_confirmation',
        paymentStatus: 'unpaid',
        items: [{ productId: product.id, productName: product.name, quantity: val.quantity, unitPrice: product.sellingPrice, discount: val.discount }],
        discount: val.discount,
        tax: 0,
        shipping: val.shipping,
        totalAmount: this.calculatedTotal(),
      });
      this.snackBar.open('سفارش جدید ثبت شد.', 'بستن', { duration: 2500 });
    }
    this.router.navigate(['/orders']);
  }
}
