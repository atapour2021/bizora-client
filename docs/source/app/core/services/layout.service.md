# LayoutService

[Documentation index](../../../README.md)

- **Kind**: service
- **Source**: [`src/app/core/services/layout.service.ts`](../../../../../src/app/core/services/layout.service.ts) (35 lines)

## Purpose

Viewport and layout state service. Uses CDK `BreakpointObserver`: `isMobile` for `max-width: 767.98px`, `isTablet` for `768px–1023.98px`. Exposes `sidebarCollapsed` with `toggleSidebar()`, and `pageTitle`/`breadcrumb` signals updated by `setPageMeta()` (called by `PageHeaderComponent`). Defaults: title "داشبورد", breadcrumb ["بیزورا","داشبورد"].

## Structure

## Class `LayoutService`

Source line 6 in `src/app/core/services/layout.service.ts` (35 lines in file).

**Decorators**: `@Injectable({ providedIn: 'root' })`

**Injected dependencies** (via `inject()`):

- `breakpointObserver: inject(BreakpointObserver)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `breakpointObserver` | `` |  | `inject(BreakpointObserver)` |
| `isMobile` | `` |  | `toSignal( this.breakpointObserver.observe('(max-width: 767.98px)').pipe(map((res) => res.matches)), { initialValue: false } )` |
| `isTablet` | `` |  | `toSignal( this.breakpointObserver .observe('(min-width: 768px) and (max-width: 1023.98px)') .pipe(map((res) => res.matches)), { initialValue: false } )` |
| `sidebarCollapsed` | `` |  | `signal<boolean>(false)` |
| `pageTitle` | `` |  | `signal<string>('داشبورد')` |
| `breadcrumb` | `` |  | `signal<string[]>(['بیزورا', 'داشبورد'])` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `toggleSidebar` | `(): void` | no | public |  | 26 |
| `setPageMeta` | `(title: string, breadcrumb: string[]): void` | no | public |  | 30 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
