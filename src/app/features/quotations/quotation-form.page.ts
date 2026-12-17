import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { environment } from '../../../environments/environment';
import { BizoraDataService } from '../../core/services/bizora-data.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { TomanPipe } from '../../shared/pipes/toman.pipe';

@Component({
  selector: 'app-quotation-form-page',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, RouterLink, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule, MatSelectModule, PageHeaderComponent, TomanPipe],
  template: `
    <app-page-header title="صدور پیش‌فاکتور جدید" [breadcrumb]="['بیزورا', 'پیش‌فاکتورها', 'جدید']">
      <a mat-stroked-button routerLink="/quotations">انصراف</a>
    </app-page-header>

    <div class="ai-builder-card">
      <h3><mat-icon>auto_awesome</mat-icon> پیش‌فاکتور هوشمند با هوش مصنوعی</h3>
      <div class="ai-row">
        <mat-form-field appearance="outline" class="ai-input">
          <mat-label>توضیح دهید (مثلاً: پیش‌فاکتور ۱۰ لپ‌تاپ با ۵٪ تخفیف برای شرکت آرتا)</mat-label>
          <input matInput [ngModel]="aiPrompt()" (ngModelChange)="aiPrompt.set($event)" />
        </mat-form-field>
        <button mat-flat-button color="primary" type="button" (click)="generateWithAi()" [disabled]="aiLoading()">
          {{ aiLoading() ? 'در حال تولید...' : 'تولید پیش‌نویس' }}
        </button>
      </div>
    </div>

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
              <mat-option [value]="p.id">{{ p.name }}</mat-option>
            }
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>تعداد</mat-label>
          <input matInput type="number" formControlName="quantity" min="1" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>تخفیف (٪)</mat-label>
          <input matInput type="number" formControlName="discountPercent" min="0" max="100" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>مالیات (٪)</mat-label>
          <input matInput type="number" formControlName="taxPercent" min="0" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>هزینه ارسال (تومان)</mat-label>
          <input matInput type="number" formControlName="shippingCost" min="0" />
        </mat-form-field>
      </div>

      <div class="total-bar">
        <span>مبلغ نهایی پیش‌فاکتور:</span>
        <strong>{{ finalTotal() | toman }}</strong>
      </div>

      <div class="form-actions">
        <button mat-flat-button color="primary" type="submit" [disabled]="form.invalid">ثبت پیش‌فاکتور</button>
      </div>
    </form>
  `,
  styles: [`
    .ai-builder-card { background: var(--bizora-primary-soft); border: 1px solid var(--bizora-primary-border); border-radius: var(--bizora-radius-md); padding: 16px; margin-bottom: 16px; h3 { display: flex; align-items: center; gap: 8px; margin: 0 0 10px; font-size: 0.95rem; color: var(--bizora-primary); } }
    .ai-row { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; .ai-input { flex: 1; min-width: 240px; } }
    .form-card { background: var(--bizora-bg-surface); border: 1px solid var(--bizora-border-color); border-radius: var(--bizora-radius-md); padding: 20px; }
    .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; }
    .total-bar { display: flex; justify-content: space-between; padding: 14px; background: var(--bizora-bg-subtle); border-radius: var(--bizora-radius-sm); margin: 14px 0; strong { color: var(--bizora-primary); } }
    .form-actions { display: flex; justify-content: flex-end; }
  `],
})
export class QuotationFormPage {
  readonly data = inject(BizoraDataService);
  private readonly http = inject(HttpClient);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  readonly aiPrompt = signal('');
  readonly aiLoading = signal(false);

  readonly form = this.fb.nonNullable.group({
    customerId: ['', Validators.required],
    productId: ['', Validators.required],
    quantity: [1, [Validators.required, Validators.min(1)]],
    discountPercent: [0, [Validators.min(0), Validators.max(100)]],
    taxPercent: [10, Validators.min(0)],
    shippingCost: [0, Validators.min(0)],
  });

  generateWithAi(): void {
    const prompt = this.aiPrompt().trim();
    if (!prompt) {
      this.snackBar.open('لطفاً توضیح پیش‌فاکتور را وارد کنید.', 'بستن', { duration: 2500 });
      return;
    }
    this.aiLoading.set(true);
    this.http
      .post<{
        customerId: string;
        productId: string;
        quantity: number;
        discountPercent: number;
        taxPercent: number;
        note?: string;
      }>(`${environment.apiUrl}/quotations/ai-draft`, { prompt })
      .subscribe({
        next: (res) => {
          this.form.patchValue({
            customerId: res.customerId,
            productId: res.productId,
            quantity: res.quantity,
            discountPercent: res.discountPercent,
            taxPercent: res.taxPercent,
          });
          this.aiLoading.set(false);
          this.snackBar.open(res.note ? `پیش‌نویس اعمال شد (${res.note})` : 'پیش‌نویس هوشمند اعمال شد.', 'بستن', {
            duration: 3500,
          });
        },
        error: () => {
          this.aiLoading.set(false);
        },
      });
  }

  finalTotal(): number {
    const val = this.form.getRawValue();
    const prod = this.data.products().find((p) => p.id === val.productId);
    const base = (prod?.sellingPrice ?? 0) * (val.quantity || 1);
    const afterDiscount = base * (1 - (val.discountPercent || 0) / 100);
    const withTax = afterDiscount * (1 + (val.taxPercent || 0) / 100);
    return Math.round(withTax + (val.shippingCost || 0));
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const val = this.form.getRawValue();
    const customer = this.data.customers().find((c) => c.id === val.customerId);
    const product = this.data.products().find((p) => p.id === val.productId);
    if (!customer || !product) return;

    const now = new Date();
    const exp = new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000);
    const fmt = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });

    this.data.addQuotation({
      customerId: customer.id,
      customerName: customer.name,
      issueDate: fmt.format(now),
      expiryDate: fmt.format(exp),
      status: 'pending',
      items: [{ productId: product.id, productName: product.name, quantity: val.quantity, unitPrice: product.sellingPrice, discountPercent: val.discountPercent }],
      taxPercent: val.taxPercent,
      shippingCost: val.shippingCost,
      totalAmount: this.finalTotal(),
    });
    this.snackBar.open('پیش‌فاکتور ثبت شد.', 'بستن', { duration: 2500 });
    this.router.navigate(['/quotations']);
  }
}
