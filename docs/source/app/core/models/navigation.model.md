# Navigation model

[Documentation index](../../../README.md)

- **Kind**: model
- **Source**: [`src/app/core/models/navigation.model.ts`](../../../../../src/app/core/models/navigation.model.ts) (69 lines)

## Purpose

Defines `NavItem`, `NavGroup`, `NotificationItem`, `NAV_GROUPS`, and `MOBILE_PRIMARY_TABS` used by the sidebar and mobile navigation.

## Notes

- NAV_GROUPS sections: نمای کلی (dashboard, assistant with static badge `3`), عملیات (orders, customers, products, inventory, quotations, accounting), هوش تجاری (analytics, content studio), سیستم (plans, settings).
- `/invoices` is intentionally absent from sidebar groups; it is reachable from quotations.
- Search keywords per nav item power the sidebar/header search if present in the model.

## Structure

**Exported values**

- `NAV_GROUPS: NavGroup[] = [ { id: 'overview', label: 'نمای کلی', items: [ { id: 'dashboard', label: 'داشبورد', route: '/dashboard', icon: 'dashboard' }, { id:...`
- `MOBILE_PRIMARY_TABS: NavItem[] = [ { id: 'dashboard', label: 'داشبورد', route: '/dashboard', icon: 'dashboard' }, { id: 'sales', label: 'سفارش‌ها', route: '/...`

**Interface `NavItem`**

| Field | Type | Optional |
|---|---|---|
| `id` | `string` | no |
| `label` | `string` | no |
| `route` | `string` | no |
| `icon` | `string` | no |
| `badge` | `number` | yes |

**Interface `NavGroup`**

| Field | Type | Optional |
|---|---|---|
| `id` | `string` | no |
| `label` | `string` | no |
| `items` | `NavItem[]` | no |

**Interface `NotificationItem`**

| Field | Type | Optional |
|---|---|---|
| `id` | `string` | no |
| `title` | `string` | no |
| `description` | `string` | no |
| `time` | `string` | no |
| `read` | `boolean` | no |
| `icon` | `string` | no |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
