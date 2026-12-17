# SidebarComponent

[Documentation index](../../../../README.md)

- **Kind**: component
- **Source**: [`src/app/core/layout/sidebar/sidebar.component.ts`](../../../../../../src/app/core/layout/sidebar/sidebar.component.ts) (38 lines)
- **Source**: [`src/app/core/layout/sidebar/sidebar.component.html`](../../../../../../src/app/core/layout/sidebar/sidebar.component.html) (68 lines)
- **Source**: [`src/app/core/layout/sidebar/sidebar.component.scss`](../../../../../../src/app/core/layout/sidebar/sidebar.component.scss) (226 lines)

## Purpose

Sidebar navigation for desktop and mobile drawer. Renders `NAV_GROUPS` items with icons and router links, supports desktop collapse (76px), shows the AI token usage card from `SubscriptionService.mySubscription`, and shows a user card.

## Notes

- User card is hardcoded: "سارا محمدی / مدیر فروشگاه دیجی‌آرتا" with initials "س.م" (does not use `AuthService.currentUser`).
- Calls `loadMySubscription()` on init.
- Emits `itemClicked` (used by drawer to close menu). Input `isDrawer` toggles mobile drawer styling.
- Navigation badges include a static `3` on the assistant item (defined in navigation.model).

## Structure

## Class `SidebarComponent`

Source line 11 in `src/app/core/layout/sidebar/sidebar.component.ts` (38 lines in file).

**Decorators**: 

**Inheritance**: `implements OnInit`

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-sidebar` |
| standalone | `true` |
| templateUrl | `./sidebar.component.html` |
| styleUrl | `./sidebar.component.scss` |
| imports | `[DecimalPipe, RouterLink, RouterLinkActive, MatIconModule, MatProgressBarModule, MatTooltipModule]` |

**Injected dependencies** (via `inject()`):

- `layoutService: inject(LayoutService)`
- `subService: inject(SubscriptionService)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `layoutService` | `` |  | `inject(LayoutService)` |
| `subService` | `` |  | `inject(SubscriptionService)` |
| `navGroups` | `` |  | `NAV_GROUPS` |
| `isDrawer` | `` |  | `input<boolean>(false)` |
| `itemClicked` | `` |  | `output<void>()` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `ngOnInit` | `(): void` | no | public |  | 26 |
| `get isCollapsed` | `(): boolean` | no | public |  | 30 |
| `onNavClick` | `(): void` | no | public |  | 34 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
