# Bizora Client — Complete Codebase Memory & Index

## 1. Project & Build Overview
- **Project**: `Bizora-Client` (`d:\projects\Bizora\bizora-client`)
- **Repository**: `https://github.com/atapour2021/bizora-client.git` (active branch: `dev`)
- **Language & Direction**: Persian (Farsi), global RTL (`<html lang="fa" dir="rtl">` in `src/index.html`)
- **Typography**: `Vazirmatn` + `Material Icons Outlined` / `Material Icons`
- **Currency & Date**: Toman (`TomanPipe`), Persian Jalali calendar conventions
- **Build Command (Windows PowerShell)**: `.\node_modules\.bin\ng.cmd build --progress=false` (output: `www/`)

---

## 2. Ionic & Angular Configuration Index
| File | Key Configuration |
|---|---|
| `package.json` | Angular `22.3.2`, `@ionic/angular` `^9.0.0`, `@angular/material`, `@angular/cdk`, `highcharts`, `rxjs` `~7.8.0`, `vitest`, `@playwright/test` |
| `ionic.config.json` | `{ "name": "Bizora-Client", "integrations": {}, "type": "angular-standalone" }` |
| `angular.json` | Builder `@angular/build:application`, output `www/`, `inlineStyleLanguage: "scss"`, styles `["src/global.scss", "src/theme/variables.scss"]`, style budget `2kb` warn / `4kb` error |
| `tsconfig.json` | `strict: true`, `strictTemplates: true`, `strictInjectionParameters: true`, `noImplicitOverride: true`, `noPropertyAccessFromIndexSignature: true`, `target: "es2022"` |
| `src/main.ts` | Bootstraps `AppComponent` with `IonicRouteStrategy`, `provideIonicAngular()`, `provideRouter(routes, withPreloading(PreloadAllModules), withComponentInputBinding())` |
| `src/index.html` | `lang="fa" dir="rtl"`, Google Fonts (`Vazirmatn`, `Material Icons`, `Material Icons Outlined`) |
| `src/theme/variables.scss` | CSS custom properties for light & `body.dark-theme` (`--bizora-primary: #5b4df7`, `--bizora-bg-*`, `--bizora-text-*`, `--bizora-border-*`, `--bizora-sidebar-width: 260px`) |
| `src/global.scss` | Ionic CSS imports + Angular Material M3 light (`$bizora-light-theme`) & dark (`$bizora-dark-theme`) themes, global `direction: rtl`, `overflow-x: hidden` |

---

## 3. Root & Routing (`src/app/`)
- `src/app/app.component.ts` / `.html` / `.scss` (`AppComponent`, `<ion-app><ion-router-outlet /></ion-app>`)
- `src/app/app.routes.ts`:
  - **Auth (outside shell)**: `/login`, `/register`, `/forgot-password`
  - **Shell (`MainLayoutComponent`)**:
    - `/dashboard` → `DashboardPage`
    - `/assistant` → `AssistantPage`
    - `/orders` → `OrdersListPage`, `/orders/new` → `OrderFormPage`, `/orders/:id` → `OrderDetailPage`, `/orders/:id/edit` → `OrderFormPage`
    - `/sales` → redirects to `/orders`
    - `/customers` → `CustomersListPage`, `/customers/new` → `CustomerFormPage`, `/customers/:id` → `CustomerDetailPage`, `/customers/:id/edit` → `CustomerFormPage`
    - `/products` → `ProductsListPage`, `/products/new` → `ProductFormPage`, `/products/:id` → `ProductDetailPage`, `/products/:id/edit` → `ProductFormPage`
    - `/inventory` → `InventoryPage`
    - `/quotations` → `QuotationsListPage`, `/quotations/new` → `QuotationFormPage`, `/quotations/:id` → `QuotationDetailPage`
    - `/invoices` → `InvoicesPage`
    - `/accounting` → `AccountingPage`
    - `/analytics` → `AnalyticsPage`
    - `/content-studio` → `ContentStudioPage`
    - `/plans` → `PlansPage`
    - `/settings` → `SettingsPage`
    - `''` & `'**'` → redirect to `/dashboard`

---

## 4. Core Layer (`src/app/core/`)

### Layout Components (`src/app/core/layout/`)
| Component | Selector | Files | Responsibility |
|---|---|---|---|
| `MainLayoutComponent` | `app-main-layout` | `main-layout/main-layout.component.{ts,html,scss}` | Desktop/tablet persistent right-side RTL sidebar; mobile `ion-menu` (`side="start"`, `--width: 260px`, `--background: var(--bizora-bg-sidebar)`) + bottom tabs |
| `SidebarComponent` | `app-sidebar` | `sidebar/sidebar.component.{ts,html,scss}` | Grouped nav (`NAV_GROUPS`), collapsible on desktop/tablet, full-width in mobile drawer (`isDrawer`), user profile footer |
| `HeaderComponent` | `app-header` | `header/header.component.{ts,html,scss}` | Page title & breadcrumb, global search, notification menu with unread badge, light/dark toggle, profile menu (`/login` logout link) |
| `MobileNavigationComponent` | `app-mobile-navigation` | `mobile-navigation/mobile-navigation.component.{ts,html,scss}` | Ionic `ion-tab-bar` with `MOBILE_PRIMARY_TABS` + "بیشتر" menu trigger |

### Models (`src/app/core/models/`)
- `navigation.model.ts`: `NavItem`, `NavGroup`, `NotificationItem`, `NAV_GROUPS`, `MOBILE_PRIMARY_TABS`
- `business.model.ts`: `OrderStatus`, `PaymentStatus`, `SalesChannel`, `CustomerType`, `StockStatus`, `QuotationStatus`, `InvoiceStatus`, `OrderItem`, `OrderTimelineEvent`, `Order`, `Customer`, `Product`, `StockMovement`, `Warehouse`, `QuotationItem`, `Quotation`, `Invoice`, `AiInsight`

### Services (`src/app/core/services/`)
- `ThemeService` (`theme.service.ts`): Signal `isDark`, `toggleTheme()`, persists `bizora-theme` in `localStorage`, toggles `body.dark-theme`.
- `LayoutService` (`layout.service.ts`): Breakpoint signals `isMobile` (`<768px`), `isTablet` (`768px–1024px`), `sidebarCollapsed`, `pageTitle`, `breadcrumb`.
- `BizoraDataService` (`bizora-data.service.ts`): Signal-based API store for orders, customers, products, warehouses/stock, quotations, and invoices.
- `SubscriptionService` (`subscription.service.ts`): Signal-based subscription plans, per-user AI token quota, customer wallet (`myWallet`, `chargeWallet`), and admin usage/wallet management (`adminWallets`, `adminAdjustWallet`).
- `LoadingService` (`loading.service.ts`): Global HTTP `GET` (`isFetching`) and mutation (`isMutating`) tracking.

---

## 5. Shared Layer (`src/app/shared/`)

### Components (`src/app/shared/components/`)
| Component | Selector | File | Purpose |
|---|---|---|---|
| `PageHeaderComponent` | `app-page-header` | `page-header/page-header.component.ts` | Page title, subtitle, action slot, updates `LayoutService` meta |
| `KpiCardComponent` | `app-kpi-card` | `kpi-card/kpi-card.component.ts` | Metric card with icon, value, comparison, and +/- percentage badge |
| `StatusBadgeComponent` | `app-status-badge` | `status-badge/status-badge.component.ts` | Maps order, payment, stock, quotation, invoice, customer statuses to Persian labels & colors |
| `EmptyStateComponent` | `app-empty-state` | `empty-state/empty-state.component.ts` | Empty-state card with icon, message, and optional action button |
| `ConfirmDialogComponent` | `app-confirm-dialog` | `confirm-dialog/confirm-dialog.component.ts` | Material confirmation dialog (`ConfirmDialogData`) |
| `ChartContainerComponent` | `app-chart-container` | `chart-container/chart-container.component.ts` | Highcharts wrapper; reactively updates on `options()` and `ThemeService.isDark()` |
| `PagePlaceholderComponent` | `app-page-placeholder` | `page-placeholder/page-placeholder.component.{ts,html,scss}` | Reusable placeholder card (used during initial shell setup) |

### Services, Pipes & Directives
- **Service**: `HighchartsService` (`src/app/shared/services/highcharts.service.ts`) — RTL/Persian & light/dark theme options + `mergeOptions()`
- **Pipe**: `TomanPipe` (`src/app/shared/pipes/toman.pipe.ts`, `name: 'toman'`) — formats numbers with `fa-IR` separators + `تومان`
- **Directives**: None custom-defined yet (`src/app/shared/directives/` not created)

---

## 6. Feature Pages (`src/app/features/`)
- **Auth (`features/auth/`)**: `AuthShellComponent` (`auth-shell.component.ts`), `LoginPage` (`login.page.ts`), `RegisterPage` (`register.page.ts`), `ForgotPasswordPage` (`forgot-password.page.ts`)
- **Dashboard (`features/dashboard/`)**: `DashboardPage` (`dashboard.page.{ts,html,scss}`) — 5 KPIs, Highcharts area-spline chart, AI insights, recent orders, inventory alerts, top products, recent customers
- **AI Assistant (`features/assistant/`)**: `AssistantPage` (`assistant.page.ts`) — Chat UI, suggested prompts, typing state, copy, clear
- **Orders (`features/orders/`)**: `OrdersListPage` (`orders-list.page.ts`), `OrderDetailPage` (`order-detail.page.ts`), `OrderFormPage` (`order-form.page.ts`)
- **Customers (`features/customers/`)**: `CustomersListPage` (`customers-list.page.ts`), `CustomerDetailPage` (`customer-detail.page.ts`), `CustomerFormPage` (`customer-form.page.ts`)
- **Products (`features/products/`)**: `ProductsListPage` (`products-list.page.ts`), `ProductDetailPage` (`product-detail.page.ts`), `ProductFormPage` (`product-form.page.ts`)
- **Inventory (`features/inventory/`)**: `InventoryPage` (`inventory.page.ts`) — Overview KPIs, AI banner, tabs for Product Stock, Stock Movements, Warehouses
- **Quotations (`features/quotations/`)**: `QuotationsListPage` (`quotations-list.page.ts`), `QuotationFormPage` (`quotation-form.page.ts` with AI Quotation Builder), `QuotationDetailPage` (`quotation-detail.page.ts`)
- **Invoices (`features/invoices/`)**: `InvoicesPage` (`invoices.page.ts`)
- **Analytics (`features/analytics/`)**: `AnalyticsPage` (`analytics.page.ts`) — 6 Highcharts charts + AI Q&A
- **Content Studio (`features/content-studio/`)**: `ContentStudioPage` (`content-studio.page.ts`)
- **Settings (`features/settings/`)**: `SettingsPage` (`settings.page.ts`) — 7 configuration tabs

### Legacy / Unused Starter Files (kept intact, not routed)
- `src/app/home/home.page.{ts,html,scss,spec.ts}`
- `src/app/features/sales/sales.page.ts`
- `src/app/features/customers/customers.page.ts`
- `src/app/features/products/products.page.ts`
- `src/app/features/quotations/quotations.page.ts`

---

## 7. Conventions & Gotchas
- Import Ionic standalone components from `@ionic/angular` (not `@ionic/angular/standalone`).
- `Highcharts` is CommonJS; `HighchartsService.mergeOptions()` handles `plotOptions.pie.dataLabels` array/object narrowing.
- All data and AI responses are currently local mocks ready for backend API integration.
