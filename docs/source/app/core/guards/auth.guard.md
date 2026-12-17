# authGuard and guestGuard

[Documentation index](../../../README.md)

- **Kind**: guard
- **Source**: [`src/app/core/guards/auth.guard.ts`](../../../../../src/app/core/guards/auth.guard.ts) (22 lines)

## Purpose

Functional route guards. `authGuard` allows activation only when `AuthService.isAuthenticated()` (access token present), otherwise returns a `UrlTree` to `/login`. `guestGuard` redirects authenticated users to `/dashboard`.

## Notes

- Token expiry is not checked here; expired tokens are handled later by `authInterceptor` refresh.

## Structure

**Exported functions**

| Function | Signature | Async |
|---|---|---|
| `authGuard` | `()` | no |
| `guestGuard` | `()` | no |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
