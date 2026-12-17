# AuthService

[Documentation index](../../../README.md)

- **Kind**: service
- **Source**: [`src/app/core/services/auth.service.ts`](../../../../../src/app/core/services/auth.service.ts) (107 lines)

## Purpose

Session and authentication service. Stores the full auth response under key `bizora-auth` in `localStorage` (remember me) or `sessionStorage`; exposes `currentUser` signal; methods `login`, `register`, `refresh`, `logout`, `clearSession`, `getAccessToken`, `getRefreshToken`, `isAuthenticated`.

## Notes

- Login: `POST /auth/login {identifier, password}`; register: `POST /auth/register`; refresh: `POST /auth/refresh {refreshToken}` then re-saves session; logout: fire-and-forget `POST /auth/logout {refreshToken}` then clears local session.
- Refresh keeps the existing storage choice (localStorage if a local session exists).
- The stored `AuthUser` interface omits backend `organizationId`.
- Both access and refresh tokens are stored in web storage, readable by scripts (security note in PROJECT_STATUS P1-8).

## Structure

**Interface `AuthUser`**

| Field | Type | Optional |
|---|---|---|
| `id` | `string` | no |
| `fullName` | `string` | no |
| `email` | `string` | no |
| `businessName` | `string` | yes |
| `role` | `string` | no |

**Interface `AuthResponse`**

| Field | Type | Optional |
|---|---|---|
| `accessToken` | `string` | no |
| `refreshToken` | `string` | no |
| `user` | `AuthUser` | no |

## Class `AuthService`

Source line 22 in `src/app/core/services/auth.service.ts` (107 lines in file).

**Decorators**: `@Injectable({ providedIn: 'root' })`

**Injected dependencies** (via `inject()`):

- `http: inject(HttpClient)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `http` | `` |  | `inject(HttpClient)` |
| `api` | `` |  | `'${environment.apiUrl}/auth'` |
| `currentUser` | `` |  | `signal<AuthUser \| null>(this.loadStoredUser())` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `isAuthenticated` | `(): boolean` | no | public |  | 29 |
| `getAccessToken` | `(): string \| null` | no | public |  | 33 |
| `getRefreshToken` | `(): string \| null` | no | public |  | 37 |
| `login` | `(identifier: string, password: string, rememberMe): Observable<AuthResponse>` | no | public |  | 41 |
| `register` | `(payload: { fullName: string; businessName?: string; email: string; password: string; }): Observable<AuthResponse>` | no | public |  | 47 |
| `refresh` | `(): Observable<AuthResponse>` | no | public |  | 58 |
| `logout` | `(): void` | no | public |  | 65 |
| `clearSession` | `(): void` | no | public |  | 73 |
| `saveSession` | `(res: AuthResponse, rememberMe?: boolean): void` | no | private/protected |  | 79 |
| `loadSession` | `(): AuthResponse \| null` | no | private/protected |  | 92 |
| `loadStoredUser` | `(): AuthUser \| null` | no | private/protected |  | 103 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
