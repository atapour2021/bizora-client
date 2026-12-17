import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RouterLink } from '@angular/router';
import { environment } from '../../../environments/environment';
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
      subtitle="ایمیل یا شماره موبایل خود را برای ثبت درخواست بازیابی وارد کنید"
    >
      @if (serverMessage()) {
        <div class="sent-box" [class.error]="isError()">
          <mat-icon>{{ isError() ? 'info' : 'mark_email_read' }}</mat-icon>
          <strong>{{ isError() ? 'اطلاعیه سیستم' : 'درخواست ثبت شد' }}</strong>
          <p>{{ serverMessage() }}</p>
          <a mat-flat-button color="primary" routerLink="/login" class="full-btn">بازگشت به صفحه ورود</a>
        </div>
      } @else {
        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="auth-form">
          <mat-form-field appearance="outline">
            <mat-label>ایمیل یا شماره موبایل</mat-label>
            <input matInput formControlName="identifier" />
            <mat-icon matSuffix>email</mat-icon>
          </mat-form-field>

          <button
            mat-flat-button
            color="primary"
            type="submit"
            class="submit-btn"
            [disabled]="form.invalid || submitting()"
          >
            {{ submitting() ? 'در حال ارسال...' : 'درخواست بازیابی رمز عبور' }}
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
      &.error mat-icon { color: var(--bizora-warning, #d97706); }
      p { margin: 0 0 8px; font-size: 0.84rem; color: var(--bizora-text-secondary); }
    }
  `],
})
export class ForgotPasswordPage {
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);
  private readonly snackBar = inject(MatSnackBar);

  readonly submitting = signal(false);
  readonly isError = signal(false);
  readonly serverMessage = signal('');
  readonly form = this.fb.nonNullable.group({
    identifier: ['', Validators.required],
  });

  onSubmit(): void {
    if (this.form.invalid || this.submitting()) return;
    this.submitting.set(true);
    const { identifier } = this.form.getRawValue();
    this.http.post<{ message?: string }>(`${environment.apiUrl}/auth/forgot-password`, { identifier }).subscribe({
      next: (res) => {
        this.submitting.set(false);
        this.isError.set(false);
        const msg = res?.message || 'درخواست بازیابی ثبت شد.';
        this.serverMessage.set(msg);
        this.snackBar.open(msg, 'بستن', { duration: 3500 });
      },
      error: (err: unknown) => {
        this.submitting.set(false);
        this.isError.set(true);
        const msg =
          err instanceof HttpErrorResponse && typeof err.error?.message === 'string'
            ? err.error.message
            : 'سرویس ارسال ایمیل بازیابی رمز عبور در این نسخه پیکربندی نشده است.';
        this.serverMessage.set(msg);
        this.snackBar.open(msg, 'بستن', { duration: 4000 });
      },
    });
  }
}
