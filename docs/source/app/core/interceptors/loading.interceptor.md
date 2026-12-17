# loadingInterceptor

[Documentation index](../../../README.md)

- **Kind**: interceptor
- **Source**: [`src/app/core/interceptors/loading.interceptor.ts`](../../../../../src/app/core/interceptors/loading.interceptor.ts) (11 lines)

## Purpose

HTTP interceptor that calls `LoadingService.start(method)` before the request and `stop(method)` in `finalize`. GET requests increment the fetching counter; all other methods increment the mutating counter.

## Structure

**Exported functions**

| Function | Signature | Async |
|---|---|---|
| `loadingInterceptor` | `(req, next)` | no |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
