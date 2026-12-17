# MobileNavigationComponent

[Documentation index](../../../../README.md)

- **Kind**: component
- **Source**: [`src/app/core/layout/mobile-navigation/mobile-navigation.component.ts`](../../../../../../src/app/core/layout/mobile-navigation/mobile-navigation.component.ts) (22 lines)
- **Source**: [`src/app/core/layout/mobile-navigation/mobile-navigation.component.html`](../../../../../../src/app/core/layout/mobile-navigation/mobile-navigation.component.html) (18 lines)
- **Source**: [`src/app/core/layout/mobile-navigation/mobile-navigation.component.scss`](../../../../../../src/app/core/layout/mobile-navigation/mobile-navigation.component.scss) (21 lines)

## Purpose

Mobile bottom navigation using `ion-tab-bar`: primary tabs from `MOBILE_PRIMARY_TABS` (dashboard, orders, assistant, customers) plus a "بیشتر" button that emits `moreClicked` to open the drawer menu.

## Structure

## Class `MobileNavigationComponent`

Source line 7 in `src/app/core/layout/mobile-navigation/mobile-navigation.component.ts` (22 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-mobile-navigation` |
| standalone | `true` |
| templateUrl | `./mobile-navigation.component.html` |
| styleUrl | `./mobile-navigation.component.scss` |
| imports | `[RouterLink, RouterLinkActive, MatIconModule, IonTabBar, IonTabButton, IonLabel]` |

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `tabs` | `` |  | `MOBILE_PRIMARY_TABS` |
| `moreClicked` | `` |  | `output<void>()` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `onMoreClick` | `(): void` | no | public |  | 18 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
