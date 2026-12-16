import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  try {
    const raw = localStorage.getItem('bizora-auth');
    if (raw) {
      const parsed = JSON.parse(raw) as { accessToken?: string };
      if (parsed.accessToken) {
        req = req.clone({
          setHeaders: { Authorization: `Bearer ${parsed.accessToken}` },
        });
      }
    }
  } catch {
    // Ignore malformed auth storage
  }
  return next(req);
};
