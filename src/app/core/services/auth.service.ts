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

  login(identifier: string, password: string): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.api}/login`, { identifier, password })
      .pipe(tap((res) => this.saveSession(res)));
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

  logout(): void {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as { refreshToken?: string };
        if (parsed.refreshToken) {
          this.http.post(`${this.api}/logout`, { refreshToken: parsed.refreshToken }).subscribe();
        }
      } catch {
        // Ignore
      }
    }
    localStorage.removeItem(AUTH_STORAGE_KEY);
    this.currentUser.set(null);
  }

  private saveSession(res: AuthResponse): void {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(res));
    this.currentUser.set(res.user);
  }

  private loadStoredUser(): AuthUser | null {
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      if (!raw) return null;
      return (JSON.parse(raw) as AuthResponse).user ?? null;
    } catch {
      return null;
    }
  }
}
