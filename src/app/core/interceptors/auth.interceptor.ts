import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { BehaviorSubject, catchError, filter, switchMap, take, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

let isRefreshing = false;
const refreshSubject = new BehaviorSubject<string | null>(null);

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const snackBar = inject(MatSnackBar);
  const token = authService.getAccessToken();

  const authReq = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  return next(authReq).pipe(
    catchError((error: unknown) => {
      if (
        error instanceof HttpErrorResponse &&
        error.status === 401 &&
        !req.url.includes('/auth/login') &&
        !req.url.includes('/auth/register') &&
        !req.url.includes('/auth/refresh')
      ) {
        const refreshToken = authService.getRefreshToken();
        if (!refreshToken) {
          authService.clearSession();
          void router.navigate(['/login']);
          if (error instanceof HttpErrorResponse && error.status !== 401) {
        const msgMap: Record<number, string> = {
          403: 'شما مجوز انجام این عملیات را ندارید.',
          404: 'مورد درخواستی یافت نشد.',
          429: 'تعداد درخواست‌ها زیاد است؛ لطفاً کمی صبر کنید.',
        };
        const msg =
          msgMap[error.status] ??
          (error.status >= 500 ? 'خطای داخلی سرور رخ داده است.' : 'خطا در ارتباط با سرور.');
        if (!req.url.includes('/auth/')) {
          snackBar.open(msg, 'بستن', { duration: 3000 });
        }
      }

      return throwError(() => error);
        }

        if (!isRefreshing) {
          isRefreshing = true;
          refreshSubject.next(null);
          return authService.refresh().pipe(
            switchMap((res) => {
              isRefreshing = false;
              refreshSubject.next(res.accessToken);
              return next(
                req.clone({ setHeaders: { Authorization: `Bearer ${res.accessToken}` } })
              );
            }),
            catchError((refreshErr) => {
              isRefreshing = false;
              authService.clearSession();
              void router.navigate(['/login']);
              return throwError(() => refreshErr);
            })
          );
        }

        return refreshSubject.pipe(
          filter((t): t is string => t !== null),
          take(1),
          switchMap((newToken) =>
            next(req.clone({ setHeaders: { Authorization: `Bearer ${newToken}` } }))
          )
        );
      }

      if (error instanceof HttpErrorResponse && error.status !== 401) {
        const msgMap: Record<number, string> = {
          403: 'شما مجوز انجام این عملیات را ندارید.',
          404: 'مورد درخواستی یافت نشد.',
          429: 'تعداد درخواست‌ها زیاد است؛ لطفاً کمی صبر کنید.',
        };
        const msg =
          msgMap[error.status] ??
          (error.status >= 500 ? 'خطای داخلی سرور رخ داده است.' : 'خطا در ارتباط با سرور.');
        if (!req.url.includes('/auth/')) {
          snackBar.open(msg, 'بستن', { duration: 3000 });
        }
      }

      return throwError(() => error);
    })
  );
};
