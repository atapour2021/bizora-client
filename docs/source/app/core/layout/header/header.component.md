# HeaderComponent

[Documentation index](../../../../README.md)

- **Kind**: component
- **Source**: [`src/app/core/layout/header/header.component.ts`](../../../../../../src/app/core/layout/header/header.component.ts) (128 lines)
- **Source**: [`src/app/core/layout/header/header.component.html`](../../../../../../src/app/core/layout/header/header.component.html) (140 lines)
- **Source**: [`src/app/core/layout/header/header.component.scss`](../../../../../../src/app/core/layout/header/header.component.scss) (195 lines)

## Purpose

Top bar: menu/collapse toggle, page title and breadcrumb from `LayoutService`, global search across loaded orders/customers/products (max 6 results), theme toggle, notifications menu, and profile menu.

## Notes

- Notifications are loaded once on init with `GET /notifications`; the menu supports mark-one and mark-all read via `PATCH /notifications/:id/read` and `/read-all`.
- Unread count is local; there is no polling.
- Search reads `BizoraDataService` signals only (no API search).
- Profile menu shows real user initials/name/email, links to `/settings` and `/dashboard`, and calls `AuthService.logout()` then navigates to `/login`.
- Emits `mobileMenuClicked` for the layout.

## Structure

**Interface `SearchResultItem`**

| Field | Type | Optional |
|---|---|---|
| `label` | `string` | no |
| `sublabel` | `string` | no |
| `route` | `string[]` | no |
| `icon` | `string` | no |

## Class `HeaderComponent`

Source line 25 in `src/app/core/layout/header/header.component.ts` (128 lines in file).

**Decorators**: 

**Inheritance**: `implements OnInit`

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-header` |
| standalone | `true` |
| templateUrl | `./header.component.html` |
| styleUrl | `./header.component.scss` |
| imports | `[ FormsModule, RouterLink, MatIconModule, MatButtonModule, MatBadgeModule, MatMenuModule, MatDividerModule, MatTooltipModule, ]` |

**Injected dependencies** (via `inject()`):

- `http: inject(HttpClient)`
- `router: inject(Router)`
- `data: inject(BizoraDataService)`
- `authService: inject(AuthService)`
- `layoutService: inject(LayoutService)`
- `themeService: inject(ThemeService)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `http` | `` |  | `inject(HttpClient)` |
| `router` | `` |  | `inject(Router)` |
| `data` | `` |  | `inject(BizoraDataService)` |
| `authService` | `` |  | `inject(AuthService)` |
| `layoutService` | `` |  | `inject(LayoutService)` |
| `themeService` | `` |  | `inject(ThemeService)` |
| `mobileMenuClicked` | `` |  | `output<void>()` |
| `searchQuery` | `` |  | `signal<string>('')` |
| `notifications` | `` |  | `signal<NotificationItem[]>([])` |
| `unreadCount` | `` |  | `computed(() => this.notifications().filter((n) => !n.read).length)` |
| `userDisplayName` | `` |  | `computed(() => this.authService.currentUser()?.fullName ?? 'کاربر بیزورا')` |
| `userEmail` | `` |  | `computed(() => this.authService.currentUser()?.email ?? '')` |
| `userInitials` | `` |  | `computed(() => { const parts = this.userDisplayName().trim().split(/\s+/); if (parts.length >= 2) return '${parts[0][0]}.${parts[1][0]}'; return parts[0]?.slice(0, 2) \|\| 'ب'; })` |
| `searchResults` | `` |  | `computed<SearchResultItem[]>(() => { const q = this.searchQuery().trim().toLowerCase(); if (!q) return []; const results: SearchResultItem[] = []; for (const o of this.data.orders()) { if (o.orderNumber.toLowerCase().includes(q) \|\| o.customerName.toLowerCase().includes(q)) { results.push({ label: o.orderNumber, sublabel: 'سفارش • ${o.customerName}', route: ['/orders', o.id], icon: 'shopping_cart' }); } } for (const c of this.data.customers()) { if (c.name.toLowerCase().includes(q) \|\| c.phone.includes(q)) { results.push({ label: c.name, sublabel: 'مشتری • ${c.phone}', route: ['/customers', c.id], icon: 'person' }); } } for (const p of this.data.products()) { if (p.name.toLowerCase().includes(q) \|\| p.sku.toLowerCase().includes(q)) { results.push({ label: p.name, sublabel: 'محصول • ${p.sku}', route: ['/products', p.id], icon: 'inventory_2' }); } } return results.slice(0, 6); })` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `ngOnInit` | `(): void` | no | public |  | 85 |
| `onToggleSidebar` | `(): void` | no | public |  | 91 |
| `clearSearch` | `(): void` | no | public |  | 99 |
| `navigateToResult` | `(route: string[]): void` | no | public |  | 103 |
| `markAllAsRead` | `(): void` | no | public |  | 108 |
| `markAsRead` | `(id: string): void` | no | public |  | 114 |
| `onLogout` | `(): void` | no | public |  | 123 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
