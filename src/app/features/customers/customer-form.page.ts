import { Component, OnInit, computed, inject, input } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { CustomerType } from '../../core/models/business.model';
import { BizoraDataService } from '../../core/services/bizora-data.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-customer-form-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, MatButtonModule, MatFormFieldModule, MatInputModule, MatSelectModule, PageHeaderComponent],
  template: `
    <app-page-header
      [title]="isEdit() ? 'ویرایش مشتری' : 'مشتری جدید'"
      [breadcrumb]="['بیزورا', 'مشتریان', isEdit() ? 'ویرایش' : 'جدید']"
    >
      <a mat-stroked-button routerLink="/customers">انصراف</a>
    </app-page-header>

    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="form-card">
      <div class="form-grid">
        <mat-form-field appearance="outline">
          <mat-label>نام و نام خانوادگی</mat-label>
          <input matInput formControlName="name" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>شماره تماس</mat-label>
          <input matInput formControlName="phone" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>ایمیل</mat-label>
          <input matInput formControlName="email" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>شرکت</mat-label>
          <input matInput formControlName="company" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>نوع مشتری</mat-label>
          <mat-select formControlName="type">
            <mat-option value="new">جدید</mat-option>
            <mat-option value="regular">عادی</mat-option>
            <mat-option value="vip">VIP</mat-option>
            <mat-option value="wholesale">عمده</mat-option>
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>آدرس</mat-label>
          <input matInput formControlName="address" />
        </mat-form-field>
      </div>
      <div class="form-actions">
        <button mat-flat-button color="primary" type="submit" [disabled]="form.invalid">ذخیره</button>
      </div>
    </form>
  `,
  styles: [`
    .form-card { background: var(--bizora-bg-surface); border: 1px solid var(--bizora-border-color); border-radius: var(--bizora-radius-md); padding: 20px; }
    .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; }
    .form-actions { display: flex; justify-content: flex-end; margin-top: 12px; }
  `],
})
export class CustomerFormPage implements OnInit {
  private readonly data = inject(BizoraDataService);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  readonly id = input<string>();
  readonly isEdit = computed(() => Boolean(this.id()));

  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    phone: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    company: [''],
    address: [''],
    type: ['new' as CustomerType, Validators.required],
  });

  ngOnInit(): void {
    const existing = this.data.customers().find((c) => c.id === this.id());
    if (existing) {
      this.form.patchValue(existing);
    }
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const val = this.form.getRawValue();
    if (this.isEdit() && this.id()) {
      this.data.updateCustomer(this.id()!, val);
      this.snackBar.open('اطلاعات مشتری ویرایش شد.', 'بستن', { duration: 2500 });
    } else {
      this.data.addCustomer({ ...val, status: 'active', notes: [] });
      this.snackBar.open('مشتری جدید ثبت شد.', 'بستن', { duration: 2500 });
    }
    this.router.navigate(['/customers']);
  }
}
