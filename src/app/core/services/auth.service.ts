import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  businessName?: string;
  role: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
}

const AUTH_STORAGE_KEY = 'bizora-auth';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/auth`;

  readonly currentUser = signal<AuthUser | null>(this.loadStoredUser());

  isAuthenticated(): boolean {
    return Boolean(this.getAccessToken());
  }

  getAccessToken(): string | null {
    return this.loadSession()?.accessToken ?? null;
  }

  getRefreshToken(): string | null {
    return this.loadSession()?.refreshToken ?? null;
  }

  login(identifier: string, password: string, rememberMe = true): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.api}/login`, { identifier, password })
      .pipe(tap((res) => this.saveSession(res, rememberMe)));
  }

  register(payload: {
    fullName: string;
    businessName?: string;
    email: string;
    password: string;
  }): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.api}/register`, payload)
      .pipe(tap((res) => this.saveSession(res)));
  }

  refresh(): Observable<AuthResponse> {
    const refreshToken = this.getRefreshToken() ?? '';
    return this.http
      .post<AuthResponse>(`${this.api}/refresh`, { refreshToken })
      .pipe(tap((res) => this.saveSession(res)));
  }

  logout(): void {
    const refreshToken = this.getRefreshToken();
    if (refreshToken) {
      this.http.post(`${this.api}/logout`, { refreshToken }).subscribe();
    }
    this.clearSession();
  }

  clearSession(): void {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
    this.currentUser.set(null);
  }

  private saveSession(res: AuthResponse, rememberMe?: boolean): void {
    const useLocal =
      rememberMe !== undefined ? rememberMe : Boolean(localStorage.getItem(AUTH_STORAGE_KEY));
    if (useLocal) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(res));
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
    } else {
      sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(res));
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
    this.currentUser.set(res.user);
  }

  private loadSession(): AuthResponse | null {
    try {
      const raw =
        localStorage.getItem(AUTH_STORAGE_KEY) ?? sessionStorage.getItem(AUTH_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as AuthResponse;
    } catch {
      return null;
    }
  }

  private loadStoredUser(): AuthUser | null {
    return this.loadSession()?.user ?? null;
  }
}
