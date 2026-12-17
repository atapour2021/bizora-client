# MainLayoutComponent

[Documentation index](../../../../README.md)

- **Kind**: component
- **Source**: [`src/app/core/layout/main-layout/main-layout.component.ts`](../../../../../../src/app/core/layout/main-layout/main-layout.component.ts) (34 lines)
- **Source**: [`src/app/core/layout/main-layout/main-layout.component.html`](../../../../../../src/app/core/layout/main-layout/main-layout.component.html) (22 lines)
- **Source**: [`src/app/core/layout/main-layout/main-layout.component.scss`](../../../../../../src/app/core/layout/main-layout/main-layout.component.scss) (34 lines)

## Purpose

Authenticated shell. Renders an `ion-menu` drawer sidebar for mobile, a fixed desktop sidebar when not mobile, the header, the routed page outlet, and the mobile bottom navigation bar.

## Notes

- The template renders an `<ion-menu>` containing `SidebarComponent` with `[isDrawer]="true"`, plus a second `<app-sidebar />` when `!LayoutService.isMobile()`.
- Header emits `mobileMenuClicked` to open the drawer; mobile navigation emits `moreClicked` to open the same drawer.
- Uses `viewChild` for the `IonMenu` instance.

## Structure

## Class `MainLayoutComponent`

Source line 9 in `src/app/core/layout/main-layout/main-layout.component.ts` (34 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-main-layout` |
| standalone | `true` |
| templateUrl | `./main-layout.component.html` |
| styleUrl | `./main-layout.component.scss` |
| imports | `[ RouterOutlet, IonMenu, SidebarComponent, HeaderComponent, MobileNavigationComponent, ]` |

**Injected dependencies** (via `inject()`):

- `layoutService: inject(LayoutService)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `layoutService` | `` |  | `inject(LayoutService)` |
| `mobileMenu` | `` |  | `viewChild<IonMenu>('mobileMenu')` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `openMenu` | `(): Promise<void>` | yes | public |  | 26 |
| `closeMenu` | `(): Promise<void>` | yes | public |  | 30 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
