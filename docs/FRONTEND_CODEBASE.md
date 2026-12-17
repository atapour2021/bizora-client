# Bizora AI — Frontend Codebase Documentation (`Bizora-Client`)

> Scope: actual implementation in `Bizora-Client/src` as of 2026-12-17. Verified from source. Persian RTL UI; Angular 22 standalone components; Ionic 9 + Angular Material 22; Highcharts 13.

---

## A. Frontend Overview

### A.1 Architecture

- Single Angular application, **standalone components only** (no NgModules). Bootstrapped from `src/main.ts` with `bootstrapApplication(AppComponent, { providers })`.
- Shell: `AppComponent` renders `<ion-app><ion-router-outlet /></ion-app>`.
- Routing in `src/app/app.routes.ts`: three public auth routes + one lazy-loaded protected shell route (`MainLayoutComponent`) with child pages. All pages and layout components are lazy-loaded with `loadComponent`.
- State: no NgRx/signals store library; local **Angular signals** in singleton services (`BizoraDataService`, `SubscriptionService`, `AuthService`, `LoadingService`, `LayoutService`, `ThemeService`, `AssistantService`) and in page components. `computed()` derives aggregates; templates read signals directly.
- HTTP: `provideHttpClient(withInterceptors([loadingInterceptor, authInterceptor]))`. API base is `environment.apiUrl = '/api/v1'` in both dev and prod. Dev server proxies `/api` and `/uploads` to `http://127.0.0.1:3001` (`proxy.conf.json`).
- Charts: `Highcharts` wrapped by `ChartContainerComponent` + `HighchartsService`, theme-aware and RTL.

### A.2 Angular configuration (`angular.json`, `package.json`, `tsconfig.json`)

- Angular 22.3.2, TypeScript ~6.0, `@angular/build:application` builder, output `www/`, entry `src/main.ts`, styles `["src/global.scss", "src/theme/variables.scss"]`, `inlineStyleLanguage: "scss"`, assets `src/assets` → `assets`.
- Production config: `fileReplacements` swaps `environment.ts` with `environment.prod.ts` (both contain `apiUrl: '/api/v1'`), output hashing, budgets: initial 2 MB warn / 5 MB error; anyComponentStyle 2 KB warn / 4 KB error.
- Serve: host `0.0.0.0`, port `4200`, proxy config; default configuration `development`.
- Tests builder: `@angular/build:unit-test` with Vitest runner config `vitest.config.mts` (file **not present** in repo) and setup `src/test-setup.ts`; Playwright for e2e.
- Lint: `angular-eslint` (max warnings 0), Prettier with `@ionic/prettier-config`.
- Dependencies: `@angular/core/common/forms/router/platform-browser` 22.3.2, `@angular/material`/`@angular/cdk` ^22.3.3, `@ionic/angular` ^9, `ionicons` ^8, `highcharts` ^13.1.1, `rxjs` ~7.8. Dev: `@playwright/test`, `vitest` ^5, `jsdom`.
- `tsconfig`: strict, strictTemplates, strictInjectionParameters, noImplicitOverride, noPropertyAccessFromIndexSignature.

### A.3 Ionic and Material integration

- Ionic: `provideIonicAngular()` (from `@ionic/angular`, not `@ionic/angular/standalone`), `IonicRouteStrategy` as `RouteReuseStrategy`. Ionic components used: `IonApp`, `IonRouterOutlet`, `IonMenu` (mobile drawer), `IonTabBar`/`IonTabButton`/`IonLabel` (mobile bottom navigation). Ionic CSS core/normalize/structure/typography/display/padding/flex imported in `global.scss`.
- Angular Material: M3 theme via `mat.define-theme` (light + dark, violet primary palette, Vazirmatn font). Material components used throughout: buttons, form fields, inputs, selects, tables, tabs, menus, dialogs, snackbar, badges, progress bars/spinners, slide toggles, tooltips, button toggles, dividers, cards, icons.
- No custom icon set; Material Icons font from Google Fonts CDN. `mat-icon` CSS forces `'Material Icons Outlined', 'Material Icons'`.

### A.4 Main entry points and bootstrap

1. `src/index.html`: `<html lang="fa" dir="rtl">`, title "Bizora AI | سیستم عامل هوشمند کسب‌وکار", viewport meta, Vazirmatn + Material Icons links, `<app-root>`.
2. `src/main.ts`: registers `RouteReuseStrategy`, Ionic, HttpClient with interceptors (loading first, then auth), router with `PreloadAllModules` and `withComponentInputBinding()` (so route params like `:id` bind to `input()` signals on pages).
3. `src/app/app.component.ts`: selector `app-root`, template `app.component.html` contains only `<ion-app><ion-router-outlet /></ion-app>`.
4. No `APP_INITIALIZER`; data loading starts when `BizoraDataService` is first injected (its constructor calls `refreshAll()`).

### A.5 Global providers / singleton services

| Service | File | Role |
|---|---|---|
| `AuthService` | `core/services/auth.service.ts` | Session storage, login/register/refresh/logout, `currentUser` signal |
| `BizoraDataService` | `core/services/bizora-data.service.ts` | Main entity signal store + CRUD HTTP wrappers |
| `SubscriptionService` | `core/services/subscription.service.ts` | Plans, subscription, usage, wallets |
| `LoadingService` | `core/services/loading.service.ts` | Counters for GETs (`isFetching`) and mutations (`isMutating`) |
| `LayoutService` | `core/services/layout.service.ts` | Breakpoints (`isMobile` <768px, `isTablet` 768–1023.98px), sidebar collapsed, page title/breadcrumb |
| `ThemeService` | `core/services/theme.service.ts` | Dark mode signal + `body.dark-theme` + localStorage `bizora-theme` |
| `AssistantService` | `features/assistant/assistant.service.ts` | Chat sessions in localStorage, SSE streaming |
| `HighchartsService` | `shared/services/highcharts.service.ts` | RTL/dark-aware base chart options + deep-ish merge |

### A.6 Styling and Persian RTL

- `src/global.scss`: Material theme includes, Ionic CSS, `html { direction: rtl; }`, global font/bg/color from CSS variables, `overflow-x: hidden`, `.full-width-table`, shared `.bizora-mobile-card` mobile card classes, `html,body` sizing, touch-action.
- `src/theme/variables.scss`: CSS custom properties for light theme and `body.dark-theme` (brand violet `#5b4df7`, app bg, surfaces, text, borders, shadows, sidebar widths `260px`/`76px`, header height `64px`, radii). Note: `variables.scss` is listed **after** `global.scss` in `angular.json`; custom properties are runtime so this is fine.
- All UI strings are Persian; numbers formatted with `Intl.NumberFormat('fa-IR')` (`TomanPipe`, components) and dates with `Intl.DateTimeFormat('fa-IR-u-ca-persian')` or `fa-IR`.
- Layout is right-to-left: sidebar on the right (RTL flex), `xPosition="before"` on Material menus, Highcharts `legend.rtl = true`.
- Theme is applied by toggling `dark-theme` class on `document.body`; persisted in `localStorage` under `bizora-theme`; defaults to `prefers-color-scheme`.

---

## B. Complete Folder Structure

```
Bizora-Client/
├── angular.json, package.json, tsconfig*.json, ionic.config.json
├── playwright.config.ts, e2e/app.spec.ts      # stale starter e2e test
├── proxy.conf.json                            # /api and /uploads → http://127.0.0.1:3001
├── CODEBASE_MEMORY.md                         # stale note claiming local mock data (outdated)
├── www/                                       # build output
└── src/
    ├── main.ts, index.html, global.scss, theme/variables.scss
    ├── environments/environment.ts, environment.prod.ts   # apiUrl '/api/v1'
    ├── assets/ (icon/, shapes.svg)
    ├── test-setup.ts
    └── app/
        ├── app.component.ts/.html/.scss/.spec.ts
        ├── app.routes.ts
        ├── home/                              # legacy Ionic starter page (unrouted, unused)
        ├── core/
        │   ├── guards/auth.guard.ts           # authGuard, guestGuard
        │   ├── interceptors/auth.interceptor.ts, loading.interceptor.ts
        │   ├── layout/
        │   │   ├── main-layout/               # shell: menu, sidebar, header, outlet, mobile nav
        │   │   ├── sidebar/                   # nav groups + AI credit + user card
        │   │   ├── header/                    # title/breadcrumb, search, notifications, theme, profile
        │   │   └── mobile-navigation/         # bottom tab bar for mobile
        │   ├── models/business.model.ts, navigation.model.ts
        │   └── services/                      # auth, bizora-data, subscription, theme, layout, loading
        ├── shared/
        │   ├── components/                    # action-spinner, chart-container, confirm-dialog,
        │   │                                  # empty-state, file-uploader, kpi-card, loading-skeleton,
        │   │                                  # page-header, page-placeholder, responsive-data-view, status-badge
        │   ├── pipes/toman.pipe.ts, simple-markdown.pipe.ts
        │   └── services/highcharts.service.ts
        └── features/
            ├── auth/          # auth-shell.component.ts, login.page.ts, register.page.ts, forgot-password.page.ts
            ├── dashboard/     # dashboard.page.ts/.html/.scss
            ├── assistant/     # assistant.page.ts, assistant.service.ts
            ├── orders/        # orders-list.page.ts, order-form.page.ts, order-detail.page.ts
            ├── customers/     # customers-list, customer-form, customer-detail, customers.page.ts (legacy placeholder)
            ├── products/      # products-list, product-form, product-detail, products.page.ts (legacy placeholder)
            ├── inventory/     # inventory.page.ts
            ├── quotations/    # quotations-list, quotation-form, quotation-detail, quotations.page.ts (legacy)
            ├── invoices/      # invoices.page.ts
            ├── accounting/    # accounting.page.ts
            ├── analytics/     # analytics.page.ts
            ├── content-studio/# content-studio.page.ts
            ├── plans/         # plans.page.ts
            ├── settings/      # settings.page.ts
            └── sales/         # sales.page.ts (legacy placeholder, route redirects to /orders)
```

Missing directories mentioned in the generic brief: there is **no** `directives/` folder (no custom directives), no `components/` at app root (components live under `core/layout` and `shared/components`), no separate `models/` for subscription types (interfaces inside `subscription.service.ts` and `assistant.service.ts`).

---

## C. Routing Documentation

Defined in `src/app/app.routes.ts`. Guards: `authGuard` (redirects to `/login` when no access token), `guestGuard` (redirects to `/dashboard` when authenticated).

| Route | Page | Component (lazy) | Auth | Guards | Purpose |
|---|---|---|---|---|---|
| `/login` | Login | `LoginPage` | Guest | `guestGuard` | Email/password login |
| `/register` | Register | `RegisterPage` | Guest | `guestGuard` | Create account (user + business) |
| `/forgot-password` | Forgot password | `ForgotPasswordPage` | Guest | `guestGuard` | Shows server 501 message; no reset |
| `/` | Shell layout | `MainLayoutComponent` | Required | `authGuard` | Parent of all authenticated routes |
| `/dashboard` | Dashboard | `DashboardPage` | Required | parent `authGuard` | KPIs, sales chart, insights, recent lists |
| `/assistant` | AI Sales Assistant | `AssistantPage` | Required | `authGuard` | Streaming chat with tool badges and confirm actions |
| `/orders` | Orders list | `OrdersListPage` | Required | `authGuard` | Sales/orders management |
| `/orders/new` | New order | `OrderFormPage` | Required | `authGuard` | Create order |
| `/orders/:id` | Order detail | `OrderDetailPage` | Required | `authGuard` | View order, status change, timeline |
| `/orders/:id/edit` | Edit order | `OrderFormPage` | Required | `authGuard` | Edit order |
| `/sales` | — | redirect | Required | `authGuard` | Redirects to `/orders` |
| `/customers` | Customers list | `CustomersListPage` | Required | `authGuard` | Customer directory |
| `/customers/new` | New customer | `CustomerFormPage` | Required | `authGuard` | Create customer |
| `/customers/:id` | Customer detail | `CustomerDetailPage` | Required | `authGuard` | Stats, notes |
| `/customers/:id/edit` | Edit customer | `CustomerFormPage` | Required | `authGuard` | Edit customer |
| `/products` | Products list | `ProductsListPage` | Required | `authGuard` | Product catalog |
| `/products/new` | New product | `ProductFormPage` | Required | `authGuard` | Create product with image upload |
| `/products/:id` | Product detail | `ProductDetailPage` | Required | `authGuard` | Pricing/margin/stock |
| `/products/:id/edit` | Edit product | `ProductFormPage` | Required | `authGuard` | Edit product |
| `/inventory` | Inventory | `InventoryPage` | Required | `authGuard` | Stock tabs, movements, warehouses |
| `/quotations` | Quotations list | `QuotationsListPage` | Required | `authGuard` | Quotations + convert/duplicate/delete |
| `/quotations/new` | New quotation | `QuotationFormPage` | Required | `authGuard` | Manual or AI-draft quotation |
| `/quotations/:id` | Quotation detail | `QuotationDetailPage` | Required | `authGuard` | Read-only summary |
| `/invoices` | Invoices | `InvoicesPage` | Required | `authGuard` | Invoice list; issue from newest order |
| `/accounting` | Accounting | `AccountingPage` | Required | `authGuard` | Financial overview + OCR draft |
| `/analytics` | Analytics | `AnalyticsPage` | Required | `authGuard` | 6 charts + AI Q&A box |
| `/content-studio` | Content Studio | `ContentStudioPage` | Required | `authGuard` | Text/image/video content generation |
| `/plans` | Plans & subscription | `PlansPage` | Required | `authGuard` | Plans, token recharge, wallet, admin tabs |
| `/settings` | Settings | `SettingsPage` | Required | `authGuard` | Business settings tabs |
| `''` (inside shell) | — | redirect | Required | `authGuard` | Redirects to `/dashboard` |
| `**` | — | redirect | — | — | Redirects to `/dashboard` (unauthenticated then redirected to `/login` by guard) |

Routing notes:
- Lazy loading: every page and layout is `loadComponent`; router uses `PreloadAllModules`.
- Route params: `:id` is made available via `withComponentInputBinding()` as `readonly id = input<string>()` / `input.required<string>()` on detail/form pages. **No page fetches a single entity by id**; detail/edit pages read from `BizoraDataService` signals, so a hard refresh shows "not found" until `refreshAll()` completes (and if the entity is not in the org list it stays missing).
- Child routes: `orders`, `customers`, `products`, `quotations` each have nested children under the shell.
- No dedicated 404/error page; unknown routes redirect to `/dashboard`.
- No route-level role guards; admin-only UI sections are conditional on `currentUser()?.role === 'admin'` (only in Plans page).

---

## D. Complete Page Documentation

All authenticated pages sit inside `MainLayoutComponent`: sticky header, sidebar (desktop/tablet) or drawer + bottom tab bar (mobile). Each page uses `PageHeaderComponent` to push title/breadcrumb into `LayoutService`. Shared loading/error behavior: `LoadingService` drives skeletons in `ResponsiveDataView` and spinners in `ActionSpinnerComponent`; global `authInterceptor` shows Material snackbar for non-401 API errors (using backend message when present); pages generally have no local error state.

### D.1 Auth pages (`features/auth`)

**AuthShellComponent** (`auth-shell.component.ts`) — shared wrapper: centered card, brand logo/tagline, page title/subtitle inputs, theme toggle button.

**LoginPage** — `/login`
- Purpose: authenticate and enter app.
- UI: Material form fields (identifier, password with visibility toggle), "remember me" checkbox (default true), forgot-password link, submit button with `ActionSpinner`, register link.
- Form: `identifier` required; `password` required, minLength 6; `rememberMe` boolean.
- Submit: `AuthService.login(identifier, password, rememberMe)` → `POST /auth/login`; on success calls `dataService.refreshAll()`, `subscriptionService.loadMySubscription()`, `loadMyWallet()`, shows success snackbar, navigates `/dashboard`; on error shows "نام کاربری یا رمز عبور اشتباه است.".
- Loading: submit disabled when form invalid or `loadingService.isMutating()`.

**RegisterPage** — `/register`
- Fields: fullName (required), businessName (required in UI; optional in backend DTO), email (required + email validator), password (required, min 6), confirmPassword (required); group validator `passwordMatchValidator` shows Persian mismatch message when touched.
- Submit: `AuthService.register` → `POST /auth/register`; success refreshes data/subscription/wallet, navigates `/dashboard`; error snackbar "خطا در ثبت‌نام. ایمیل ممکن است تکراری باشد."
- No submit spinner/disabled on loading beyond `form.invalid`.

**ForgotPasswordPage** — `/forgot-password`
- Single field identifier (required).
- Submit: `POST /auth/forgot-password` with `{identifier}`; backend returns 501; page displays response message in an info box ("اطلاعیه سیستم") with link back to login, and snackbar. No actual reset flow. Note: backend has no DTO for this endpoint and ignores the body.

### D.2 Dashboard (`features/dashboard/dashboard.page.ts/.html/.scss`)

- Route `/dashboard`. Greeting uses first name from `AuthService.currentUser()` and current Jalali date; header actions link to `/analytics` and `/quotations/new`.
- KPIs: مجموع فروش (`data.totalSales()` computed client-side from orders), تعداد سفارش‌ها (`orders.length`), سود خالص (backend `dashboard.summary.netProfit`), مشتریان (`customers.length`), ارزش موجودی انبار (computed from products). No change-percent comparison.
- Chart: Highcharts `areaspline` of `data.salesSeries()` (backend last 7 active orders reversed, amounts in millions Toman), height 300, with a روزانه/ماهانه toggle that only changes local `period` signal (not wired to data).
- Insights panel: `data.insights()` from `BusinessRulesService` via dashboard summary; each shows icon/severity, title, description, link (`actionRoute`).
- Lists: recent 5 orders (link to `/orders/:id`), inventory alerts (stock status !== `in_stock`, link to product), top 4 products by `salesCount`, recent 4 customers.
- Error/empty: empty arrays render empty sections; no explicit empty-state components here; chart shows "بدون داده" when series empty.

### D.3 AI Assistant (`features/assistant/assistant.page.ts`, `assistant.service.ts`)

- Route `/assistant`. Layout: sessions panel (desktop always, mobile toggle) + chat shell.
- Sessions: persisted in `localStorage` key `bizora-chat-sessions-v1`; default welcome message (id `welcome`); actions new session, select, delete, clear current; regenerate last user message; streaming indicator with stop button.
- Prompts row: 5 hardcoded suggested prompts (does not call `GET /assistant/suggestions`).
- Sending: `AssistantService.sendMessageStream(text)` appends user + empty assistant messages, then `fetch POST /assistant/stream` with `Authorization: Bearer` token and body `{message, history}` where history = last 8 non-welcome messages. On 401 with refresh token, calls `authService.refresh()` once and retries. Parses SSE `event: meta` (toolsUsed, pendingAction), `event: chunk` (delta appended to message), `event: done` (provider). `AbortController` stop; on other errors sets error bubble text. After stream reloads subscription summary.
- Message rendering: `SimpleMarkdownPipe` (escaped HTML with headings/bold/code/lines), tool badges, provider not displayed, copy button, regenerate button.
- Pending action: if `pendingAction` present, shows confirm button "تایید و {label}". `confirmAction` (single-flight `confirming` signal) posts to `POST /quotations` for `create_draft_quotation` (items single, taxPercent 10, shippingCost 0) or `POST /orders` for `create_draft_order` (channel `ai_assistant`, taxPercent 10), then clears `pendingAction`, refreshes all data, shows snackbar. Note: orders request is valid DTO but backend fails on timeline bug; quotations request succeeds but quotation is not org-scoped in backend.
- Mobile: sessions hidden unless toggled; input is a single-line Material input (Enter sends).

### D.4 Orders (`features/orders`)

**OrdersListPage** — `/orders`
- Header with "ثبت سفارش جدید" link. KPIs: total orders, total sales, delivered count, pending-confirmation count.
- Filters (client-side on loaded orders): search (order number/customer), order status, payment status, sales channel.
- Data table (desktop) / `bizora-mobile-card` list (mobile) via `ResponsiveDataViewComponent` (skeleton while GET loading, empty state).
- Columns: orderNumber (link), customer, date, total (Toman), payment badge, status badge, actions menu (view, edit, change to delivered, print via `window.print()`, cancel with `ConfirmDialogComponent`).
- `changeStatus` calls `data.updateOrderStatus(id, status)` and shows a success snackbar immediately (the HTTP call is fire-and-forget; failures only show the interceptor snackbar). Status choices here ignore backend transition rules; invalid ones return 400.
- `cancelOrder` confirms then PATCH status `cancelled` with note.

**OrderFormPage** — `/orders/new` and `/orders/:id/edit`
- Header title switches by `isEdit` (from `:id`). Cancel link to `/orders`.
- Reactive form: customerId (required, select from `customers()`), productId (required, select from `products()` showing price), quantity (required, min 1), channel (required: website/instagram/ai_assistant/in_person/phone), discount (min 0, Toman), shipping (min 0, Toman).
- Single-item only. Edit prefills from the order found in the signal store: first item's product/quantity, discount, shipping, channel, customer. No `date`, `tax`, `notes` fields.
- Live total: `sellingPrice * qty - discount + shipping` (no tax) via a `tick` signal updated on valueChanges.
- Submit: edit → `data.updateOrder(id, {customerId, customerName, channel, items:[single item with unitPrice, discount], discount, shipping})`; create → `data.addOrder({customerId, customerName, date (Jalali today), channel, orderStatus, paymentStatus, items, discount, tax:0, shipping, totalAmount})`. Both are fire-and-forget; navigates to `/orders` immediately and shows snackbar. **Create payload contains fields not in `CreateOrderDto` (`orderStatus`, `paymentStatus`, `tax`, `totalAmount`) → backend ValidationPipe rejects with 400.** Edit payload matches `UpdateOrderDto` (but server recomputes tax and ignores item unitPrice).

**OrderDetailPage** — `/orders/:id`
- Reads order from store; if missing shows `EmptyStateComponent` ("سفارش یافت نشد") — note its `actionClicked` is not bound, so the action button does nothing.
- Shows items (quantity × unitPrice, line total = qty*price − discount), discount, shipping, final total (tax not shown), badges for order/payment status, a status `mat-select` with all 5 statuses (no transition filtering), and the timeline list (raw status code + date + note).
- `onStatusChange` calls `data.updateOrderStatus(id, status)` and snackbar; invalid transition → 400 snackbar; backend status endpoint currently fails on timeline bug.

### D.5 Customers (`features/customers`)

**CustomersListPage** — `/customers`: KPIs (total, new type count, VIP count, total lifetime value), client search/type filter, table/cards, view/edit/delete. Delete uses confirm dialog → `DELETE /customers/:id` (server role-restricted to admin/manager, but UI shows it to everyone). Snackbar on click (not waiting for response).

**CustomerFormPage** — `/customers/new` and `/customers/:id/edit`: reactive form name (required), phone (required), email (required + email), company, address, type (new/regular/vip/wholesale). Edit prefills from store. Create calls `data.addCustomer({...val, status:'active', notes: []})` → **extra fields `status`/`notes` not in `CreateCustomerDto` → 400**; edit sends `val` → `PATCH /customers/:id` (valid). Navigates `/customers` with immediate snackbar.

**CustomerDetailPage** — `/customers/:id`: from store; shows company, address, total purchases, orders count, registration date; hardcoded "پیشنهاد AI" text (not real AI); notes list + add note (`POST /customers/:id/notes`); links to create order (no customer preselected) and edit. `EmptyState` has no bound action.

### D.6 Products (`features/products`)

**ProductsListPage** — `/products`: KPIs (total, active, low stock, inventory value), search by name/SKU and stock-status filter, thumbnails with error fallback `assets/icon/favicon.png`, columns name/sku/category/selling price/stock/status/actions, mobile cards, delete with confirm (`DELETE`, server role admin/manager), view/edit links.

**ProductFormPage** — `/products/new` and `/products/:id/edit`: reactive form name, sku, category (default 'عمومی'), description, purchasePrice, sellingPrice, minStock (5), stockCentral (10), active toggle (true), imageUrl (`assets/icon/favicon.png`). `FileUploaderComponent` bound to `imageUrl` (`POST /uploads/image`). Live margin percent: `round((selling − purchase)/selling*100)`. Edit prefills product from store. Create sends `{...val, stockStore:0, stockOther:0}` → valid for `CreateProductDto`; edit sends `val` → valid for `UpdateProductDto`. Navigates `/products` with immediate snackbar.

**ProductDetailPage** — `/products/:id`: from store; purchase/selling price, margin %, salesCount, stock status, stock split central/store/other, minStock; edit link. No stock image shown.

### D.7 Inventory (`features/inventory/inventory.page.ts`)

- Route `/inventory`. KPIs: inventory value, product count, low-stock count, out-of-stock count.
- Hardcoded AI banner text ("هدفون بی‌سیم نویزکنسلینگ و ساعت هوشمند سری ۹ ...").
- Three Material tabs:
  1. **موجودی کالاها**: search by name; table/cards columns central/store/total/status; quick adjust (+5 / −1) buttons call `data.adjustProductStock(productId, 'central', delta, description)` → `POST /inventory/adjust` then refetch movements; snackbar shown immediately. No adjustment dialog.
  2. **گردش کالا**: table/cards of `movements()` (product, raw type, quantity, date, description; source/destination only in mobile card).
  3. **انبارها**: cards of `warehouses()` with name/location/manager/capacity progress bar. Read-only — no create/edit UI (despite `POST /warehouses` and unused `addWarehouse` service method).

### D.8 Quotations (`features/quotations`)

**QuotationsListPage** — `/quotations`: KPIs (total, pending, accepted), client search + status filter (pending/accepted/draft), table/mobile cards; actions: convert (window `confirm` → `POST /quotations/:id/convert`, then `data.refreshAll()`, snackbar with "مشاهده سفارش‌ها" action navigating `/orders`), duplicate (`data.duplicateQuotation` → `POST /:id/duplicate`), delete (desktop confirms and calls `DELETE`; mobile calls `data.deleteQuotation` without confirm). Links to `/invoices` and `/quotations/new`.

**QuotationFormPage** — `/quotations/new`:
- AI builder card: prompt input + "تولید پیش‌نویس" button → `POST /quotations/ai-draft {prompt}`; patches customerId, productId, quantity, discountPercent, taxPercent; shows snackbar with `note` if default choices were made; errors only via interceptor.
- Main form: customerId (required), productId (required), quantity (required min 1), discountPercent (min 0 max 100), taxPercent (default 10, min 0), shippingCost (min 0). Single item.
- Live total: `round(base*(1−d/100)*(1+tax/100) + shipping)`.
- Submit builds issueDate/expiryDate (today and +10 days, Jalali) and calls `data.addQuotation({... status:'pending', items:[...], taxPercent, shippingCost, totalAmount})` → **extra `status`/`totalAmount` not in `CreateQuotationDto` → 400**. Navigates `/quotations` immediately.

**QuotationDetailPage** — `/quotations/:id`: read-only card with status, issue date, expiry date, final amount only (no items/terms/actions). From store.

Legacy `quotations.page.ts` exists (placeholder) but is not routed.

### D.9 Invoices (`features/invoices/invoices.page.ts`)

- Route `/invoices`. Header: link to `/quotations`; button "صدور فاکتور از سفارش" calls `data.createInvoiceFromOrder(orders()[0].id)` → `POST /invoices/from-order/:orderId` (always uses the newest loaded order; no selector; if no orders nothing happens silently).
- Table/cards columns: invoiceNumber, customerName, issueDate, amount, status, print action (`window.print()`). Does not display paidAmount/payments.
- No payment recording UI, no invoice detail page, no filters. Data from store only.

### D.10 Accounting (`features/accounting/accounting.page.ts`)

- Route `/accounting`. On init: `GET /accounting/overview`; initial local object has zeroed P&L/cashFlow and empty lists, so on 403 (starter plan) the page shows zeros and the interceptor snackbar (no upsell panel).
- KPIs: total revenue, net profit (backend `pnl.netProfit`), cash inflow, receivables.
- Tabs:
  1. **سود و زیان و جریان نقد**: Highcharts column chart of revenue, COGS, netProfit, cashInflow, receivables.
  2. **سرفصل حساب‌ها**: table/cards of `accounts` (code, name, category, balance).
  3. **اسناد حسابداری خودکار**: journal entries table/cards (date, reference, debit, credit, amount).
  4. **حساب‌های دریافتنی**: receivable invoices table/cards (invoice, customer, remaining, status).
  5. **اسکن هوشمند رسید (OCR)**: file input (only captures `file.name` into `selectedFileName`, default `'receipt.jpg'`), optional text hint, button → `POST /accounting/ocr {fileName, rawTextHint}`; shows JSON draft in `<pre>`; snackbar that no auto-posting occurred. The file itself is never uploaded or read.

### D.11 Analytics (`features/analytics/analytics.page.ts`)

- Route `/analytics`. Header range toggle `3m|6m|12m`.
- Data load: `loadSummary(range)` → `GET /analytics/summary?range=...`. Called in `constructor` via `effect()` on `range` **and** in `ngOnInit` (duplicate initial request). Backend ignores `range` (always returns 6 months).
- AI ask box: question input + "تحلیل" button → `POST /analytics/ask {question}`; displays returned deterministic answer string. No loading/disabled state.
- KPIs: revenue, netProfit, profitMargin, avgOrderValue.
- Six charts (Highcharts via `ChartContainerComponent`): revenue areaspline (millions), profit column (millions), orders line, category donut pie, channel bar (percent), top products column (falls back to hardcoded categories/data `['لپ‌تاپ Pro 15','هدفون بی‌سیم']`, `[48,134]` when list empty).

### D.12 Content Studio (`features/content-studio/content-studio.page.ts`)

- Route `/content-studio`.
- Left card: mode toggle (`text`, `image`, `video`, `text_image`, default `text_image`); product searchable select (custom search input inside mat-select; options from `data.products()`); selected product card with thumbnail; topic, description, campaign goal (default 'افزایش فروش'), platform select (اینستاگرام default, وب‌سایت, تلگرام, لینکدین, پیامک); generate button with spinner + progress bar.
- On init: `GET /content-studio/history`; auto-selects first product and fetches `GET /products/:id` (fallback to store on error); fills topic/description if empty.
- Generate: `POST /content-studio/generate-bundle` with `{mode, productId, topic, description, campaignGoal, platform}` (no tone sent; backend defaults tone). Response fills `record`, `imageUrl`, `videoUrl`, `videoStoryboard`; text record prepended to history.
- Right card preview: title, body (or editable textarea; "ذخیره" only updates local signal — does **not** call `PATCH /content-studio/:id`), hashtags, CTA, char count, actions (edit toggle, regenerate, copy, download `.txt`); image preview with download and "تنظیم برای محصول" (`data.updateProduct(id, {imageUrl})` → `PATCH /products/:id`); video player/download if URL + storyboard text.
- History list at bottom with delete (`DELETE /content-studio/:id`).
- Empty state message when nothing generated yet.

### D.13 Plans (`features/plans/plans.page.ts`)

- Route `/plans`. OnInit loads plans, my subscription, my wallet; if `currentUser().role === 'admin'` also admin usage and admin wallets.
- Quota banner: plan name, tokens used / total, usage %, warning border when `needsRecharge`; buttons "+۵۰,۰۰۰ توکن" and "+۲۰۰,۰۰۰ توکن" → `POST /subscriptions/recharge {tokens}` (non-admin pays `tokens` Toman from wallet; requires wallet balance).
- Wallet card: shows `wallet.balanceToman`; text says charging is done by system admin. `chargeWallet()` method exists in the page and service but no button invokes it.
- Tabs:
  1. Plans grid: cards from `plans()` with price, token/image limits, max products/warehouses, accounting/OCR feature check icons; button disabled for current plan; upgrade → `POST /subscriptions/upgrade {planCode}`. No wallet-balance or admin caveats shown.
  2. Admin only: user wallets table/cards with fixed buttons +500,000 / −100,000 Toman → `POST /subscriptions/admin/wallets/:userId/adjust` then reload.
  3. Admin only: usage report table/cards with "شارژ +۵۰,۰۰۰ توکن" → `POST /subscriptions/admin/recharge/:userId {tokens: 50000}` then reload usage.
- No plan-editing UI despite `PATCH /subscriptions/plans/:id`.

### D.14 Settings (`features/settings/settings.page.ts`)

- Route `/settings`. OnInit `GET /settings` (no error handling).
- Header save button → `PUT /settings` with all 11 fields; snackbar on success; 403 for non admin/manager (all registered users are manager).
- Tabs: پروفایل کسب‌وکار (businessName, phone, email, address), حساب کاربری (read-only fullName/email/role label), تنظیمات عمومی (defaultTaxPercent, defaultDiscountPercent, invoicePrefix, allowNegativeStock toggle), ظاهر (dark mode toggle bound to ThemeService), ارز و تقویم (currency toman/rial, calendar jalali/gregorian), تنظیمات هوش مصنوعی (aiTone pro/friendly). No form validation; numeric inputs coerced with unary `+`.

### D.15 Unrouted legacy pages and components

- `src/app/home/home.page.*` — Ionic starter template page with spec; not routed.
- `src/app/features/sales/sales.page.ts`, `customers/customers.page.ts`, `products/products.page.ts`, `quotations/quotations.page.ts` — placeholder pages using `PagePlaceholderComponent`; not routed (customer/product/order/quotation routes use the list pages). `PagePlaceholderComponent` is only used by these.

---

## E. Components and Shared UI

### E.1 Layout components (`core/layout`)

| Component | Selector | Inputs / Outputs | Description |
|---|---|---|---|
| `MainLayoutComponent` | `app-main-layout` | viewChild `IonMenu` | `<ion-menu side="start">` with drawer sidebar for mobile; desktop sidebar when `!isMobile()`; header; `<router-outlet>`; bottom nav when mobile. |
| `SidebarComponent` | `app-sidebar` | `isDrawer` input; `itemClicked` output | Nav groups from `NAV_GROUPS`; collapsed mode on desktop (`76px`); AI credit card from `mySubscription` (progress bar; link `/plans`); hardcoded user footer "سارا محمدی / مدیر فروشگاه دیجی‌آرتا" and avatar "س.م"; loads subscription on init. |
| `HeaderComponent` | `app-header` | `mobileMenuClicked` output | Toggle button (mobile menu or sidebar collapse); page title + breadcrumb from `LayoutService`; global search across loaded orders/customers/products (max 6 results) inline dropdown; theme toggle; notifications menu (loads `GET /notifications` once; unread badge; mark-one/mark-all; shows title + time only); profile menu (initials from real user, name/email, links `/settings`, `/dashboard`, logout calls `AuthService.logout()` and navigates `/login`). |
| `MobileNavigationComponent` | `app-mobile-navigation` | `moreClicked` output | `ion-tab-bar` with 4 tabs (dashboard, orders, assistant, customers) + "بیشتر" button opening the menu. |

### E.2 Shared components (`shared/components`)

| Component | Inputs | Outputs | Notes |
|---|---|---|---|
| `PageHeaderComponent` | `title` required, `subtitle`, `breadcrumb` | — | Sets `LayoutService` page meta on init; content projection for action buttons. |
| `KpiCardComponent` | `label` required, `value` required, `icon`, `comparison`, `changePercent` | — | Metric card; no comparison used by any page currently. |
| `StatusBadgeComponent` | `status` required | — | Maps 20 status codes to Persian label and tone (`success/info/warning/danger/neutral`); unknown codes display raw. |
| `EmptyStateComponent` | `title`, `description`, `icon`, `actionLabel` | `actionClicked` | Empty-state card; only some pages bind the action. |
| `ConfirmDialogComponent` | dialog data `{title, message, confirmLabel?, cancelLabel?}` | returns boolean | Material dialog used by orders list and customer/product delete. |
| `ChartContainerComponent` | `title`, `subtitle`, `height` (default 280), `options` required | — | Highcharts wrapper; re-updates on options/theme change; `[chart-actions]` slot. |
| `ResponsiveDataViewComponent<T>` | `items`, `loading`, `emptyTitle`, `emptyDescription`, `emptyIcon`, `trackByFn`; content child template `#mobileCard`; projected `[desktopTable]` | — | Shows `LoadingSkeleton` when `loading() || loadingService.isFetching()`, empty state, mobile cards, or desktop table. |
| `LoadingSkeletonComponent` | `rows` (default 4) | — | Shimmer cards. |
| `ActionSpinnerComponent` | `active` | — | Inline Material spinner shown when `active()` or `loadingService.isMutating()`. |
| `FileUploaderComponent` | `label` ('آپلود تصویر محصول'), `accept` ('image/*'), `value` | `valueChange` | Drag/drop or picker; client-side image type and 5 MB checks; uploads to `POST /uploads/image` with FormData; preview/edit/remove; snackbars on success/error. |
| `PagePlaceholderComponent` | `title` required, `description`, `icon`, `breadcrumb` | — | Legacy placeholder used by unrouted placeholder pages. |

### E.3 Pipes and services

- `TomanPipe` (`toman`): formats number with `Intl.NumberFormat('fa-IR')` and appends `تومان`; accepts `showUnit` arg.
- `SimpleMarkdownPipe` (`simpleMarkdown`): escapes HTML, then converts `###`/`##`, `-`/`*` lists (does not wrap in `<ul>`), `**bold**`, `` `code` ``, newlines to `<br>`; returns `SafeHtml` via `bypassSecurityTrustHtml` (escaping happens first).
- `HighchartsService`: `getBaseOptions()` (transparent background, Vazirmatn font, credits off, theme-aware axis/tooltip/legend colors, RTL legend, pie data label style) and `mergeOptions(options)` merging chart/xAxis/yAxis/legend/tooltip/plotOptions.pie.

### E.4 Navigation model (`core/models/navigation.model.ts`)

`NAV_GROUPS`:
- نمای کلی: داشبورد (`/dashboard`), دستیار فروش هوشمند (`/assistant`, static badge `3`).
- عملیات: فروش و سفارش‌ها (`/orders`), مشتریان (`/customers`), محصولات (`/products`), انبار (`/inventory`), پیش‌فاکتور و فاکتور (`/quotations`), حسابداری و مالی (`/accounting`). Note: `/invoices` is not in the sidebar; it is reachable from the quotations page.
- هوش تجاری: تحلیل و گزارش فروش (`/analytics`), استودیوی تولید محتوا (`/content-studio`).
- سیستم: پلن‌ها و اشتراک (`/plans`), تنظیمات (`/settings`).

---

## F. Frontend Services and API Integration

### F.1 `AuthService` (`core/services/auth.service.ts`)

- Signals: `currentUser` (initialized from stored user).
- Storage key `bizora-auth`; stores full `AuthResponse` JSON in `localStorage` when "remember me" (login default true), else `sessionStorage`. Refresh/login without explicit rememberMe preserves existing storage choice (localStorage if key present).
- Methods: `isAuthenticated()` (access token present), `getAccessToken()`, `getRefreshToken()`, `login(identifier, password, rememberMe)` → `POST /auth/login`, `register(payload)` → `POST /auth/register`, `refresh()` → `POST /auth/refresh {refreshToken}` and re-saves session, `logout()` → fire-and-forget `POST /auth/logout` + `clearSession()`, `clearSession()`.
- `AuthUser` interface omits `organizationId` though the backend returns it; no org context is displayed or stored separately.

### F.2 `BizoraDataService` (`core/services/bizora-data.service.ts`)

- Signals: `loading`, `error`, `orders`, `customers`, `products`, `warehouses`, `movements`, `quotations`, `invoices`, `insights`, `salesSeries`, `netProfit`, `profitMargin`.
- Computed: `totalSales` (non-cancelled orders), `totalOrdersCount`, `inventoryValue`.
- Constructor calls `refreshAll()`: `forkJoin` of 8 GETs — `/orders`, `/customers`, `/products`, `/warehouses`, `/inventory/movements`, `/quotations`, `/invoices`, `/dashboard/summary`; each has `catchError(() => of([] / empty summary))`, so failures leave empty data and `loading=false`; `error` signal is only set if the forkJoin itself errors (practically never due to catchError). Starts immediately when the service is first injected (e.g., on login page via login page injection) — causes unauthenticated requests before login.
- Helpers: `getProductTotalStock`, `getProductStockStatus` (`out_of_stock` if ≤0, `low_stock` if ≤minStock, else `in_stock`).
- Mutations (all fire-and-forget `.subscribe` with only `next` handlers; no error handling here, global interceptor shows snackbars):
  - `addOrder` POST `/orders`; `updateOrder` PATCH `/orders/:id`; `updateOrderStatus` PATCH `/orders/:id/status`.
  - `addCustomer` POST `/customers`; `updateCustomer` PATCH `/customers/:id`; `deleteCustomer` DELETE; `addCustomerNote` POST `/customers/:id/notes`.
  - `addProduct` POST `/products`; `updateProduct` PATCH `/products/:id`; `deleteProduct` DELETE.
  - `adjustProductStock` POST `/inventory/adjust` then refetch `/inventory/movements`.
  - `addWarehouse` POST `/warehouses` (unused by UI).
  - `addQuotation` POST `/quotations`; `deleteQuotation` DELETE `/quotations/:id`; `duplicateQuotation` POST `/quotations/:id/duplicate`.
  - `convertQuotationToOrder` POST `/quotations/:id/convert` — returns `null`, not used by pages (list uses direct HttpClient).
  - `createInvoiceFromOrder` POST `/invoices/from-order/:orderId` — returns `null`.
- Pages/components using it: dashboard, orders (list/form/detail), customers (list/form/detail), products (list/form/detail), inventory, quotations list (reads; form create), invoices, content studio (products + updateProduct), assistant page (refreshAll), header search.

### F.3 `SubscriptionService` (`core/services/subscription.service.ts`)

- Signals: `plans`, `mySubscription`, `adminUsage`, `myWallet`, `adminWallets`.
- Methods: `loadPlans` GET `/subscriptions/plans`; `loadMySubscription` GET `/subscriptions/me`; `upgradePlan(planCode)` POST `/subscriptions/upgrade`; `rechargeTokens(tokens)` POST `/subscriptions/recharge`; `loadAdminUsage` GET `/subscriptions/admin/usage`; `adminRechargeUser(userId, tokens)` POST `/subscriptions/admin/recharge/:userId`; `loadMyWallet` GET `/subscriptions/wallet/me`; `chargeWallet(amountToman)` POST `/subscriptions/wallet/charge` (unused); `loadAdminWallets` GET `/subscriptions/admin/wallets`; `adminAdjustWallet(userId, amountToman, description?)` POST `/subscriptions/admin/wallets/:userId/adjust`.
- Used by: sidebar (subscription credit), login/register (prefetch), plans page, assistant service (reload subscription after stream).
- Load methods use `.subscribe({ next })` without error handlers; admin list load failures leave empty lists.

### F.4 `AssistantService` (`features/assistant/assistant.service.ts`)

- See D.3. Interfaces `PendingAssistantAction`, `ChatMessage`, `ChatSession`. Uses `fetch` (not HttpClient) for SSE; interceptors don't see it, so error handling and 401 refresh are manual. Sessions stored in `localStorage` on every signal change via `effect`.

### F.5 Other services

- `LoadingService` — used by `loading.interceptor.ts` (all HttpClient requests), `ActionSpinnerComponent`, `ResponsiveDataViewComponent`.
- `LayoutService` — used by layout, `PageHeaderComponent`, pages that render mobile-specific UI (assistant).
- `ThemeService` — used by header, auth shell, chart container, settings page.
- `HighchartsService` — used only by `ChartContainerComponent`.

### F.6 HTTP interceptors

1. `loadingInterceptor` — calls `loadingService.start(req.method)` before `next` and `stop` in `finalize`; GET increments fetch counter, everything else mutation counter.
2. `authInterceptor` — clones request with `Authorization: Bearer <accessToken>` when present.
   - On 401 (except URLs containing `/auth/login`, `/auth/register`, `/auth/refresh`): if no refresh token → `clearSession()` + navigate `/login`; else single-flight refresh using module-level `isRefreshing` + `refreshSubject`; concurrent 401s wait for the new token and retry with it; refresh failure clears session and navigates `/login`.
   - On non-401 errors (and URL not containing `/auth/`): opens snackbar with backend `message` (first element if array) or status-based Persian text (403/404/429/5xx/generic) for 3.5 s.
   - `POST /auth/forgot-password` returns 501, which is under `/auth/`, so the interceptor does not snackbar it; the page handles it.
   - SSE `fetch` calls in `AssistantService` are outside the interceptor (including loading tracking).

### F.7 Models (`core/models`)

- `business.model.ts`: `OrderStatus`, `PaymentStatus`, `SalesChannel`, `CustomerType` (note: lacks `'inactive'`, though backend type includes it), `StockStatus`, `QuotationStatus`, `InvoiceStatus`, `OrderItem`, `OrderTimelineEvent`, `Order`, `Customer`, `Product`, `StockMovement`, `Warehouse`, `QuotationItem`, `Quotation`, `Invoice` (no `paidAmount`/`payments`/`items` fields in the TS interface), `AiInsight`.
- `navigation.model.ts`: `NavItem`, `NavGroup`, `NotificationItem`, `NAV_GROUPS`, `MOBILE_PRIMARY_TABS`.
- Other types are declared inline in services/pages (`AnalyticsSummaryDto`, `AccountingOverview`, `BundleResponse`, `AuthResponse`, etc.).

---

## G. Forms and Validation

| Form / Page | Controls | Client validators | Submission | Backend validation interaction | Success / error behavior |
|---|---|---|---|---|---|
| Login (`login.page.ts`) | identifier, password, rememberMe | identifier required; password required min 6 | `POST /auth/login` | LoginDto requires identifier string, password min 6 | success: refresh data/sub, navigate `/dashboard`; error snackbar generic wrong credentials |
| Register (`register.page.ts`) | fullName, businessName, email, password, confirmPassword | all required; email format; password min 6; passwords match | `POST /auth/register` | RegisterDto: fullName, email `@IsEmail`, password min 6, businessName optional | success: refresh, navigate dashboard; error snackbar duplicate email message |
| Forgot password (`forgot-password.page.ts`) | identifier | required | `POST /auth/forgot-password` | none (endpoint ignores body, always 501) | shows server message info box + snackbar |
| Customer form (`customer-form.page.ts`) | name, phone, email, company, address, type | name/phone/email required, email format, type required | create `POST /customers` (with extra `status`, `notes`), edit `PATCH /customers/:id` | Create DTO rejects extra fields → 400; edit DTO accepts fields | always navigates `/customers` + snackbar immediately; errors only via interceptor snackbar |
| Order form (`order-form.page.ts`) | customerId, productId, quantity, channel, discount, shipping | required customer/product/quantity/channel; quantity min 1; discount/shipping min 0 | create `POST /orders` (with extra `orderStatus`, `paymentStatus`, `tax`, `totalAmount`), edit `PATCH /orders/:id` | create rejected 400 due to extra fields; server recalculates tax/prices (when DTO valid) | navigates `/orders` immediately + snackbar; no inline errors |
| Quotation form (`quotation-form.page.ts`) | AI prompt (separate signal); customerId, productId, quantity, discountPercent, taxPercent, shippingCost | required customer/product/quantity; qty min 1; discountPercent 0–100; taxPercent/shippingCost min 0 | AI: `POST /quotations/ai-draft`; create: `POST /quotations` (with extra `status`, `totalAmount`) | create rejected 400 due to extra fields; ai-draft prompt string | AI patches form + snackbar note; create navigates `/quotations` + snackbar immediately |
| Product form (`product-form.page.ts`) | name, sku, category, description, purchasePrice, sellingPrice, minStock, stockCentral, active, imageUrl (uploader) | required name/sku/category/prices/minStock/stockCentral; numeric min 0 | create `POST /products`, edit `PATCH /products/:id`; upload `POST /uploads/image` | valid DTOs; SKU duplicate 409 and plan limit 403 surfaced by interceptor | navigates `/products` + snackbar immediately |
| Assistant input (`assistant.page.ts`) | single-line chat input | non-empty, not while streaming | `POST /assistant/stream` (fetch SSE) | message string; history optional | streaming bubbles; error bubble text on failure |
| Assistant confirm action | button | single-flight guard | `POST /quotations` / `POST /orders` | see API reference | clears pending action, refreshAll, snackbar |
| Content Studio (`content-studio.page.ts`) | mode, product select/search, topic, description, campaignGoal, platform | none (button disabled only while loading) | `POST /content-studio/generate-bundle` | mode enum required (always sent), optional strings | renders preview; errors via interceptor; edit is local only |
| Settings (`settings.page.ts`) | businessName, phone, email, address, tax %, discount %, invoicePrefix, allowNegativeStock, currency, calendar, aiTone | none | `PUT /settings` | optional fields; no ranges/format checks | snackbar on success; 403 via interceptor for non-manager |
| Accounting OCR | file input (name only) + hint | none | `POST /accounting/ocr` | fileName string | shows JSON draft / snackbar |
| Analytics ask | question | non-empty check in method | `POST /analytics/ask` | question string | shows answer text |

Notes:
- No Angular template-driven `FormsModule` forms use validation; all validated forms are reactive.
- Conditional fields: none.
- Because the global `ValidationPipe` has `forbidNonWhitelisted: true`, the three frontend create payloads that send extra fields (customer `status`/`notes`, order `orderStatus`/`paymentStatus`/`tax`/`totalAmount`, quotation `status`/`totalAmount`) are rejected by the backend. This is a real integration defect (see `docs/PROJECT_STATUS.md`).

---

## H. Frontend Authentication and Permissions

### H.1 Login flow

1. `LoginPage.onSubmit` → `AuthService.login` → `POST /api/v1/auth/login`.
2. On success, response `{accessToken, refreshToken, user}` is stored under `bizora-auth` in `localStorage` (rememberMe true) or `sessionStorage` (false); `currentUser` signal updated.
3. Page calls `BizoraDataService.refreshAll()`, `SubscriptionService.loadMySubscription()`, `loadMyWallet()`, then navigates `/dashboard`.
4. Register works the same via `POST /api/v1/auth/register`.

### H.2 Token storage

- Full auth response JSON (including refresh token) in Web Storage: `localStorage` or `sessionStorage`, key `bizora-auth`. Access token decoded nowhere; user info comes from stored `res.user`.
- No cookies; no automatic cleanup timer — session expiry is detected only on the next 401 response.

### H.3 HTTP interceptors

See F.6. Angular `HttpClient` requests get Bearer header + automatic refresh on 401. The assistant's native `fetch` SSE stream implements its own Bearer header and single 401 refresh retry, and does not notify `LoadingService`.

### H.4 Route guards

- `authGuard`: `authService.isAuthenticated()` = access token string present (**does not check JWT expiry**). Missing → `router.createUrlTree(['/login'])`.
- `guestGuard`: authenticated users on `/login`, `/register`, `/forgot-password` are redirected to `/dashboard`.
- No role guard or permission guard.

### H.5 User information and organization context

- Header shows real `currentUser().fullName`, `email`, initials computed from name; dashboard greeting uses first name.
- Sidebar user card is hardcoded ("سارا محمدی", "مدیر فروشگاه دیجی‌آرتا").
- `organizationId` returned by backend is not part of the frontend `AuthUser` type and is never displayed or used; there is no organization switcher or org settings UI.

### H.6 Permission checks in UI

- Only explicit check: `PlansPage.isAdmin` (`currentUser()?.role === 'admin'`) to show admin tabs.
- Delete buttons for customers/products/orders and settings save are shown to all users although some backend routes are restricted to `admin`/`manager`; failures appear as 403 snackbars via interceptor.
- No feature-flag gating in the UI for plan features (`accounting`, `ocr`); the accounting page simply receives zeros/403.

### H.7 Session expiration and logout

- Access token expiry → next API call returns 401 → interceptor tries refresh; success retries request; failure (or missing refresh) clears storage, resets `currentUser`, navigates `/login` and the original error propagates.
- Logout: profile menu → `AuthService.logout()` (POST `/auth/logout` with refresh token, fire-and-forget) + `clearSession()` + navigate `/login`.
- Note: `BizoraDataService` retains previously loaded signals in memory across logout/login in the same tab (it is not cleared on logout; `refreshAll` overwrites on next login).

---

## I. UI/UX and Design System

### I.1 Color palette and theme (from `src/theme/variables.scss`)

- Brand primary `#5b4df7`, hover `#4a3ce0`, soft `rgba(91,77,247,0.1)`, border `rgba(91,77,247,0.22)`.
- Light: app bg `#f7f8fc`, surface/sidebar `#ffffff`, subtle `#f1f3f9`, hover `#f4f5fa`, text `#111827`/`#6b7280`/`#9ca3af`, border `#e5e7eb`, subtle border `#f0f1f5`, shadows soft.
- Dark (`body.dark-theme`): app `#0f111a`, surface `#181b28`, sidebar `#141724`, subtle `#202436`, hover `#24293d`, text `#f3f4f6`/`#9ca3af`/`#6b7280`, border `#272c40`.
- Status colors: success `#10b981`, warning `#f59e0b`, danger `#ef4444`, info `#3b82f6` (used by badges and KPIs).
- Angular Material M3 uses the violet palette (`mat.$violet-palette`) for light and dark.

### I.2 Typography

- `Vazirmatn` (weights 300–800) via Google Fonts, fallback `system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`; CSS variable `--font-family-base`.
- Icons: Material Icons + Material Icons Outlined CDN; `mat-icon` forced to Outlined.
- Base font sizes: page titles ~1.3rem (cards 0.95–1rem, body 0.82–0.88rem, meta 0.72–0.78rem). Amounts in Toman with Persian digits.

### I.3 RTL rules

- Document `lang="fa" dir="rtl"`; `html { direction: rtl }`; layout sidebar on the right by RTL flow; `ion-menu side="start"` (start = right in RTL); Material menus `xPosition="before"`; Highcharts legend RTL; CSS logical alignment mostly via flex; occasional physical properties (`margin-left`, `left: 16px` on auth theme button, uploader preview actions) are intentional physical placements.
- Dates: Jalali formatted strings from backend and Intl (`fa-IR-u-ca-persian`); `TomanPipe` uses `fa-IR` digits.

### I.4 Responsive behavior

- `LayoutService` breakpoints: mobile `max-width: 767.98px`, tablet `768px–1023.98px`. Desktop (≥1024px) full sidebar; tablet/desktop sidebar can collapse to 76px via header button; mobile hides sidebar (drawer via `ion-menu`) and shows fixed bottom tab bar + "بیشتر" button.
- Pages use CSS grid with `repeat(auto-fit, minmax(...))` for KPIs/forms, two-column grids that collapse at 900–960px, `ResponsiveDataViewComponent` switches tables to card lists at mobile width (`bizora-mobile-card` styling in `global.scss`).
- Global `overflow-x: hidden`; Ionic padding/flex utility classes available.

### I.5 Ionic and Material usage conventions

- Ionic is used for app shell primitives (`ion-app`, `ion-router-outlet`, `ion-menu`, `ion-tab-bar`) and CSS utilities; all forms, tables, dialogs, menus, icons inside pages are Angular Material.
- Import Ionic standalone components from `@ionic/angular` (not `@ionic/angular/standalone`).
- Standalone component `imports` arrays list only used Material modules.

### I.6 Accessibility considerations

- Icon-only buttons generally have `aria-label` (header, sidebar nav `aria-label`, uploader actions, mobile menu); inputs rely on Material labels; tooltips on header/theme/sidebar-collapsed items.
- Semantic elements: `<header>`, `<aside>`, `<nav>`, `<main>`, `<table>` (Material table renders native table markup in a scrollable card).
- Gaps: charts have no text alternatives; `window.confirm()` used on quotations page while elsewhere Material dialog is used; some buttons lack labels (order actions menu has label, confirm buttons text); focus styles come from Material defaults; color contrast not audited; `SimpleMarkdownPipe` output sanitized by prior escaping.

---

*See also: `docs/BUSINESS_LOGIC.md`, `docs/API_INTEGRATION_MAP.md`, `docs/PROJECT_STATUS.md`, `docs/AI_DEVELOPER_GUIDE.md`.*
