# authInterceptor

[Documentation index](../../../README.md)

- **Kind**: interceptor
- **Source**: [`src/app/core/interceptors/auth.interceptor.ts`](../../../../../src/app/core/interceptors/auth.interceptor.ts) (91 lines)

## Purpose

HTTP interceptor. Adds `Authorization: Bearer <accessToken>` to requests. On HTTP 401 (excluding login/register/refresh URLs) it either clears the session and navigates to `/login` or performs a single-flight `POST /auth/refresh` and retries concurrent failed requests with the new token. On other HTTP errors outside `/auth/` URLs it shows a Persian MatSnackBar message using the backend `message` or a status-based fallback.

## Notes

- Single-flight refresh uses module-level state (refresh observable + subject) shared by concurrent 401 responses.
- Refresh failure clears storage and navigates to `/login`.
- Errors from `/auth/...` URLs (including forgot-password 501) are not shown by this interceptor.
- Requests made with native `fetch` in AssistantService bypass this interceptor and replicate the Bearer + refresh logic manually.

## Structure

**Exported functions**

| Function | Signature | Async |
|---|---|---|
| `extractBackendMessage` | `(error: HttpErrorResponse): string \| null` | no |
| `authInterceptor` | `(req, next)` | no |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
