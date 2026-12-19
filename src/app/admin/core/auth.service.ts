import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { api } from '../../core/api';
import { AdminUser, LoginResponse } from './models';

const STORAGE_KEY = 'dasi-admin-session';

interface Session {
  token: string;
  expiresAt: string;
  user: AdminUser;
}

/**
 * Admin sign-in. The token lives in sessionStorage, so it is gone when the browser tab
 * is closed, and it expires on its own after the time the API sets (2 hours by default).
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly session = signal<Session | null>(this.restore());
  private expiryTimer?: ReturnType<typeof setTimeout>;

  readonly user = computed(() => this.session()?.user ?? null);
  readonly isLoggedIn = computed(() => this.session() !== null);
  readonly isSuperAdmin = computed(() => this.session()?.user.role === 'SuperAdmin');

  constructor() {
    this.scheduleExpiry();
  }

  get token(): string | null {
    const s = this.session();
    if (!s) return null;
    if (new Date(s.expiresAt).getTime() <= Date.now()) {
      this.clear();
      return null;
    }
    return s.token;
  }

  async login(email: string, password: string): Promise<void> {
    const res = await firstValueFrom(
      this.http.post<LoginResponse>(api('/api/auth/login'), { email, password }),
    );
    this.store(res);
  }

  /** Re-reads the signed-in user from the API (role or name may have changed). */
  async refresh(): Promise<void> {
    if (!this.token) return;
    const user = await firstValueFrom(this.http.get<AdminUser>(api('/api/auth/me')));
    const s = this.session();
    if (s) this.store({ ...s, user });
  }

  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    const res = await firstValueFrom(
      this.http.post<LoginResponse>(api('/api/auth/change-password'), { currentPassword, newPassword }),
    );
    this.store(res);
  }

  logout(reason?: 'expired'): void {
    this.clear();
    void this.router.navigate(['/admin/login'], reason ? { queryParams: { reason } } : {});
  }

  private store(s: Session): void {
    this.session.set(s);
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(s));
    } catch {
      /* private mode: the session simply isn't kept on reload */
    }
    this.scheduleExpiry();
  }

  private clear(): void {
    this.session.set(null);
    clearTimeout(this.expiryTimer);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }

  private scheduleExpiry(): void {
    clearTimeout(this.expiryTimer);
    const s = this.session();
    if (!s) return;
    const ms = new Date(s.expiresAt).getTime() - Date.now();
    // setTimeout can't wait longer than ~24 days; the API never issues tokens that long.
    this.expiryTimer = setTimeout(() => this.logout('expired'), Math.max(0, Math.min(ms, 2 ** 31 - 1)));
  }

  private restore(): Session | null {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const s = JSON.parse(raw) as Session;
      if (!s.token || new Date(s.expiresAt).getTime() <= Date.now()) return null;
      return s;
    } catch {
      return null;
    }
  }
}
