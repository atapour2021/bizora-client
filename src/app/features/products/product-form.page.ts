import { Component, OnInit, computed, inject, input } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { BizoraDataService } from '../../core/services/bizora-data.service';
import { FileUploaderComponent } from '../../shared/components/file-uploader/file-uploader.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-product-form-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, MatButtonModule, MatFormFieldModule, MatInputModule, MatSlideToggleModule, FileUploaderComponent, PageHeaderComponent],
  template: `
    <app-page-header
      [title]="isEdit() ? 'ویرایش محصول' : 'افزودن محصول جدید'"
      [breadcrumb]="['بیزورا', 'محصولات', isEdit() ? 'ویرایش' : 'جدید']"
    >
      <a mat-stroked-button routerLink="/products">انصراف</a>
    </app-page-header>

    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="form-card">
      <div class="form-grid">
        <mat-form-field appearance="outline">
          <mat-label>نام محصول</mat-label>
          <input matInput formControlName="name" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>کد کالا (SKU)</mat-label>
          <input matInput formControlName="sku" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>دسته‌بندی</mat-label>
          <input matInput formControlName="category" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>قیمت خرید (تومان)</mat-label>
          <input matInput type="number" formControlName="purchasePrice" min="0" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>قیمت فروش (تومان)</mat-label>
          <input matInput type="number" formControlName="sellingPrice" min="0" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>حداقل موجودی</mat-label>
          <input matInput type="number" formControlName="minStock" min="0" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>موجودی اولیه</mat-label>
          <input matInput type="number" formControlName="stockCentral" min="0" />
        </mat-form-field>
      </div>
      <div class="uploader-section">
        <app-file-uploader
          label="تصویر محصول"
          [value]="form.controls.imageUrl.value"
          (valueChange)="form.controls.imageUrl.setValue($event)"
        />
      </div>
      <div class="margin-info">
        حاشیه سود محاسبه‌شده: <strong>{{ marginPercent() }}٪</strong>
        <mat-slide-toggle formControlName="active">محصول فعال است</mat-slide-toggle>
      </div>
      <div class="form-actions">
        <button mat-flat-button color="primary" type="submit" [disabled]="form.invalid">ذخیره محصول</button>
      </div>
    </form>
  `,
  styles: [`
    .form-card { background: var(--bizora-bg-surface); border: 1px solid var(--bizora-border-color); border-radius: var(--bizora-radius-md); padding: 20px; }
    .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; }
    .margin-info { display: flex; justify-content: space-between; align-items: center; padding: 12px; background: var(--bizora-bg-subtle); border-radius: var(--bizora-radius-sm); margin: 12px 0; }
    .form-actions { display: flex; justify-content: flex-end; }
  `],
})
export class ProductFormPage implements OnInit {
  private readonly data = inject(BizoraDataService);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  readonly id = input<string>();
  readonly isEdit = computed(() => Boolean(this.id()));

  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    sku: ['', Validators.required],
    category: ['عمومی', Validators.required],
    description: [''],
    purchasePrice: [0, [Validators.required, Validators.min(0)]],
    sellingPrice: [0, [Validators.required, Validators.min(0)]],
    minStock: [5, [Validators.required, Validators.min(0)]],
    stockCentral: [10, [Validators.required, Validators.min(0)]],
    active: [true],
    imageUrl: ['assets/icon/favicon.png'],
  });

  ngOnInit(): void {
    const existing = this.data.products().find((p) => p.id === this.id());
    if (existing) {
      this.form.patchValue(existing);
    }
  }

  marginPercent(): number {
    const { purchasePrice, sellingPrice } = this.form.getRawValue();
    if (!sellingPrice || sellingPrice <= 0) return 0;
    return Math.round(((sellingPrice - purchasePrice) / sellingPrice) * 100);
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const val = this.form.getRawValue();
    if (this.isEdit() && this.id()) {
      this.data.updateProduct(this.id()!, val);
      this.snackBar.open('محصول ویرایش شد.', 'بستن', { duration: 2500 });
    } else {
      this.data.addProduct({
        ...val,
        stockStore: 0,
        stockOther: 0,
        imageUrl: val.imageUrl || 'assets/icon/favicon.png',
      });
      this.snackBar.open('محصول جدید ثبت شد.', 'بستن', { duration: 2500 });
    }
    this.router.navigate(['/products']);
  }
}
