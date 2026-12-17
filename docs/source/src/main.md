# main.ts (Angular bootstrap)

[Documentation index](../README.md)

- **Kind**: bootstrap
- **Source**: [`src/main.ts`](../../../src/main.ts) (25 lines)

## Purpose

Angular standalone bootstrap. Registers the Ionic route reuse strategy and Ionic, HttpClient with `loadingInterceptor` then `authInterceptor`, and the router with `PreloadAllModules` and `withComponentInputBinding()`.

## Notes

- `withComponentInputBinding()` makes route params such as `:id` available to page `input()` signals.
- There is no `APP_INITIALIZER`; data loading starts when `BizoraDataService` is first injected.

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
