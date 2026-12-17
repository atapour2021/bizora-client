import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { BizoraDataService } from '../../core/services/bizora-data.service';
import { LoadingService } from '../../core/services/loading.service';
import { SubscriptionService } from '../../core/services/subscription.service';
import { ActionSpinnerComponent } from '../../shared/components/action-spinner/action-spinner.component';
import { AuthShellComponent } from './auth-shell.component';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    ActionSpinnerComponent,
    AuthShellComponent,
  ],
  template: `
    <app-auth-shell
      title="ورود به حساب کاربری"
      subtitle="برای مدیریت هوشمند کسب‌وکار خود وارد شوید"
    >
      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="auth-form">
        <mat-form-field appearance="outline">
          <mat-label>ایمیل یا شماره موبایل</mat-label>
          <input matInput formControlName="identifier" placeholder="sara@bizora.ai" />
          <mat-icon matSuffix>person</mat-icon>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>رمز عبور</mat-label>
          <input
            matInput
            [type]="hidePassword() ? 'password' : 'text'"
            formControlName="password"
          />
          <button
            mat-icon-button
            matSuffix
            type="button"
            (click)="hidePassword.set(!hidePassword())"
            aria-label="نمایش رمز عبور"
          >
            <mat-icon>{{ hidePassword() ? 'visibility_off' : 'visibility' }}</mat-icon>
          </button>
        </mat-form-field>

        <div class="auth-options">
          <mat-checkbox formControlName="rememberMe">مرا به خاطر بسپار</mat-checkbox>
          <a routerLink="/forgot-password" class="auth-link">فراموشی رمز عبور؟</a>
        </div>

        <button mat-flat-button color="primary" type="submit" class="submit-btn" [disabled]="form.invalid || loadingService.isMutating()">
          <app-action-spinner />
          ورود به پنل
        </button>

        <div class="auth-footer">
          <span>حساب کاربری ندارید؟</span>
          <a routerLink="/register" class="auth-link">ثبت‌نام کنید</a>
        </div>
      </form>
    </app-auth-shell>
  `,
  styles: [`
    .auth-form { display: flex; flex-direction: column; gap: 10px; }
    .auth-options { display: flex; align-items: center; justify-content: space-between; font-size: 0.82rem; margin-bottom: 6px; }
    .auth-link { color: var(--bizora-primary); font-weight: 600; text-decoration: none; font-size: 0.84rem; }
    .submit-btn { height: 44px; font-weight: 600; }
    .auth-footer { display: flex; justify-content: center; gap: 6px; margin-top: 14px; font-size: 0.84rem; color: var(--bizora-text-secondary); }
  `],
})
export class LoginPage {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);
  private readonly authService = inject(AuthService);
  private readonly dataService = inject(BizoraDataService);
  private readonly subService = inject(SubscriptionService);
  readonly loadingService = inject(LoadingService);

  readonly hidePassword = signal(true);

  readonly form = this.fb.nonNullable.group({
    identifier: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(6)]],
    rememberMe: [true],
  });

  onSubmit(): void {
    if (this.form.invalid) return;
    const { identifier, password, rememberMe } = this.form.getRawValue();
    this.authService.login(identifier, password, rememberMe).subscribe({
      next: () => {
        this.dataService.refreshAll();
        this.subService.loadMySubscription();
        this.subService.loadMyWallet();
        this.snackBar.open('خوش آمدید! در حال ورود به داشبورد...', 'بستن', { duration: 2500 });
        this.router.navigate(['/dashboard']);
      },
      error: () => {
        this.snackBar.open('نام کاربری یا رمز عبور اشتباه است.', 'بستن', { duration: 3000 });
      },
    });
  }
}
