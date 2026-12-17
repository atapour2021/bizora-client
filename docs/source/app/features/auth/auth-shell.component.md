# AuthShellComponent

[Documentation index](../../../README.md)

- **Kind**: component
- **Source**: [`src/app/features/auth/auth-shell.component.ts`](../../../../../src/app/features/auth/auth-shell.component.ts) (113 lines)

## Purpose

Shared visual wrapper for the three guest pages: centered card, brand logo/tagline, page title and subtitle inputs, and a theme toggle button. Projects page content.

## Structure

## Class `AuthShellComponent`

Source line 7 in `src/app/features/auth/auth-shell.component.ts` (113 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-auth-shell` |
| standalone | `true` |
| imports | `[MatButtonModule, MatIconModule, MatTooltipModule]` |
| template | inline (35 lines) |

- **UI tags used**: `mat-icon`
- **Control flow syntax**: `@if`
- **Event bindings**: `(click)="themeService.toggleTheme()"`

**Injected dependencies** (via `inject()`):

- `themeService: inject(ThemeService)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `themeService` | `` |  | `inject(ThemeService)` |
| `title` | `` |  | `input.required<string>()` |
| `subtitle` | `` |  | `input<string>('')` |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
