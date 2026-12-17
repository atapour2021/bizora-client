import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { BizoraDataService } from '../../core/services/bizora-data.service';
import { SubscriptionService } from '../../core/services/subscription.service';
import { AuthShellComponent } from './auth-shell.component';

function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const pass = control.get('password')?.value;
  const confirm = control.get('confirmPassword')?.value;
  return pass && confirm && pass !== confirm ? { mismatch: true } : null;
}

@Component({
  selector: 'app-register-page',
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
      title="ایجاد حساب کاربری"
      subtitle="کسب‌وکار خود را با بیزورا هوشمند کنید"
    >
      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="auth-form">
        <mat-form-field appearance="outline">
          <mat-label>نام و نام خانوادگی</mat-label>
          <input matInput formControlName="fullName" />
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>نام فروشگاه / کسب‌وکار</mat-label>
          <input matInput formControlName="businessName" />
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>ایمیل</mat-label>
          <input matInput type="email" formControlName="email" />
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>رمز عبور</mat-label>
          <input matInput [type]="hidePassword() ? 'password' : 'text'" formControlName="password" />
          <button mat-icon-button matSuffix type="button" (click)="hidePassword.set(!hidePassword())">
            <mat-icon>{{ hidePassword() ? 'visibility_off' : 'visibility' }}</mat-icon>
          </button>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>تکرار رمز عبور</mat-label>
          <input matInput [type]="hidePassword() ? 'password' : 'text'" formControlName="confirmPassword" />
        </mat-form-field>

        @if (form.hasError('mismatch') && form.get('confirmPassword')?.touched) {
          <div class="error-text">رمز عبور و تکرار آن یکسان نیستند.</div>
        }

        <button mat-flat-button color="primary" type="submit" class="submit-btn" [disabled]="form.invalid">
          ثبت‌نام و شروع
        </button>

        <div class="auth-footer">
          <span>قبلاً ثبت‌نام کرده‌اید؟</span>
          <a routerLink="/login" class="auth-link">وارد شوید</a>
        </div>
      </form>
    </app-auth-shell>
  `,
  styles: [`
    .auth-form { display: flex; flex-direction: column; gap: 8px; }
    .error-text { color: #ef4444; font-size: 0.78rem; margin-top: -4px; }
    .submit-btn { height: 44px; font-weight: 600; margin-top: 4px; }
    .auth-footer { display: flex; justify-content: center; gap: 6px; margin-top: 12px; font-size: 0.84rem; color: var(--bizora-text-secondary); }
    .auth-link { color: var(--bizora-primary); font-weight: 600; text-decoration: none; }
  `],
})
export class RegisterPage {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);
  private readonly authService = inject(AuthService);
  private readonly dataService = inject(BizoraDataService);
  private readonly subService = inject(SubscriptionService);

  readonly hidePassword = signal(true);

  readonly form = this.fb.nonNullable.group(
    {
      fullName: ['', Validators.required],
      businessName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
    },
    { validators: passwordMatchValidator }
  );

  onSubmit(): void {
    if (this.form.invalid) return;
    const { fullName, businessName, email, password } = this.form.getRawValue();
    this.authService.register({ fullName, businessName, email, password }).subscribe({
      next: () => {
        this.dataService.refreshAll();
        this.subService.loadMySubscription();
        this.subService.loadMyWallet();
        this.snackBar.open('حساب کاربری با موفقیت ایجاد شد!', 'بستن', { duration: 2500 });
        this.router.navigate(['/dashboard']);
      },
      error: () => {
        this.snackBar.open('خطا در ثبت‌نام. ایمیل ممکن است تکراری باشد.', 'بستن', { duration: 3000 });
      },
    });
  }
}
