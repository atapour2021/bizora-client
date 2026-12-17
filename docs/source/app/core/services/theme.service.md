# ThemeService

[Documentation index](../../../README.md)

- **Kind**: service
- **Source**: [`src/app/core/services/theme.service.ts`](../../../../../src/app/core/services/theme.service.ts) (31 lines)

## Purpose

Dark mode state. Signal initialized from `localStorage` key `bizora-theme` or `prefers-color-scheme`; toggling adds/removes `dark-theme` on `document.body` and persists the choice.

## Structure

## Class `ThemeService`

Source line 3 in `src/app/core/services/theme.service.ts` (31 lines in file).

**Decorators**: `@Injectable({ providedIn: 'root' })`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `storageKey` | `` |  | `'bizora-theme'` |
| `isDark` | `` |  | `signal<boolean>(this.loadInitialTheme())` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `toggleTheme` | `(): void` | no | public |  | 16 |
| `loadInitialTheme` | `(): boolean` | no | private/protected |  | 20 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
