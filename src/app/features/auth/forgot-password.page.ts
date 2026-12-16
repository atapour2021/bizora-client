import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RouterLink } from '@angular/router';
import { AuthShellComponent } from './auth-shell.component';

@Component({
  selector: 'app-forgot-password-page',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    AuthShellComponent,
  ],
  template: `
    <app-auth-shell
      title="بازیابی رمز عبور"
      subtitle="ایمیل یا شماره موبایل خود را برای دریافت لینک بازیابی وارد کنید"
    >
      @if (sent()) {
        <div class="sent-box">
          <mat-icon>mark_email_read</mat-icon>
          <strong>لینک بازیابی ارسال شد</strong>
          <p>درخواست بازیابی رمز عبور برای <span>{{ form.controls.identifier.value }}</span> ثبت گردید.</p>
          <a mat-flat-button color="primary" routerLink="/login" class="full-btn">بازگشت به صفحه ورود</a>
        </div>
      } @else {
        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="auth-form">
          <mat-form-field appearance="outline">
            <mat-label>ایمیل یا شماره موبایل</mat-label>
            <input matInput formControlName="identifier" />
            <mat-icon matSuffix>email</mat-icon>
          </mat-form-field>

          <button mat-flat-button color="primary" type="submit" class="submit-btn" [disabled]="form.invalid">
            ارسال لینک بازیابی
          </button>

          <div class="auth-footer">
            <a routerLink="/login" class="auth-link">بازگشت به ورود</a>
          </div>
        </form>
      }
    </app-auth-shell>
  `,
  styles: [`
    .auth-form { display: flex; flex-direction: column; gap: 12px; }
    .submit-btn, .full-btn { height: 44px; font-weight: 600; width: 100%; }
    .auth-footer { display: flex; justify-content: center; margin-top: 10px; font-size: 0.84rem; }
    .auth-link { color: var(--bizora-primary); font-weight: 600; text-decoration: none; }
    .sent-box {
      display: flex; flex-direction: column; align-items: center; text-align: center; gap: 10px;
      mat-icon { font-size: 40px; width: 40px; height: 40px; color: var(--bizora-primary); }
      p { margin: 0 0 8px; font-size: 0.84rem; color: var(--bizora-text-secondary); }
      span { font-weight: 600; color: var(--bizora-text-primary); }
    }
  `],
})
export class ForgotPasswordPage {
  private readonly fb = inject(FormBuilder);
  private readonly snackBar = inject(MatSnackBar);

  readonly sent = signal(false);
  readonly form = this.fb.nonNullable.group({
    identifier: ['', Validators.required],
  });

  onSubmit(): void {
    if (this.form.invalid) return;
    this.sent.set(true);
    this.snackBar.open('لینک بازیابی رمز عبور ارسال شد.', 'بستن', { duration: 2500 });
  }
}
