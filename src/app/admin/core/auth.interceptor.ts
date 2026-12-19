import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { API_URL } from '../../core/api';
import { AuthService } from './auth.service';

/**
 * Adds the admin token to admin API calls only — never to other sites or the public API —
 * and signs out when the API says the session is no longer valid.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const isAdminCall =
    req.url.startsWith(`${API_URL}/api/admin/`) || req.url.startsWith(`${API_URL}/api/auth/`);
  if (!isAdminCall) return next(req);

  const auth = inject(AuthService);
  const isLogin = req.url === `${API_URL}/api/auth/login`;
  const token = isLogin ? null : auth.token;
  const authed = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;

  return next(authed).pipe(
    catchError((err: unknown) => {
      if (!isLogin && err instanceof HttpErrorResponse && err.status === 401) auth.logout('expired');
      return throwError(() => err);
    }),
  );
};
