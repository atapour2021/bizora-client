import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, catchError, filter, switchMap, take, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

let isRefreshing = false;
const refreshSubject = new BehaviorSubject<string | null>(null);

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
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

      return throwError(() => error);
    })
  );
};
