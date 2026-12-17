# Application routes

[Documentation index](../README.md)

- **Kind**: routes
- **Source**: [`src/app/app.routes.ts`](../../../src/app/app.routes.ts) (115 lines)

## Purpose

Single route table with guest auth pages (`guestGuard`) and one protected shell route using `MainLayoutComponent` (`authGuard`) with lazy-loaded child pages.

## Notes

- Guest routes: `/login`, `/register`, `/forgot-password` (guestGuard).
- Protected child routes: `/dashboard`, `/assistant`, `/orders` (list, `new`, `:id`, `:id/edit`), `/sales` redirect to `orders`, `/customers` (list, `new`, `:id`, `:id/edit`), `/products` (list, `new`, `:id`, `:id/edit`), `/inventory`, `/quotations` (list, `new`, `:id`), `/invoices`, `/accounting`, `/analytics`, `/content-studio`, `/settings`, `/plans`, empty path redirect to `dashboard`.
- Wildcard `**` redirects to `/dashboard`; unauthenticated users then hit `authGuard` and go to `/login`. There is no dedicated 404 page.
- Every page uses `loadComponent` and the router uses `PreloadAllModules`. `withComponentInputBinding()` binds `:id` to component inputs.
- No role-based route guards exist; only the Plans page checks `currentUser().role === "admin"` for its admin tabs.
- `/invoices` is not listed in the sidebar; it is reachable from the quotations list page.

## Structure

**Exported values**

- `routes: Routes = [ { path: 'login', canActivate: [guestGuard], loadComponent: () => import('./features/auth/login.page').then((m) => m.LoginPage), }, { path:...`

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
