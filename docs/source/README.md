# Bizora Frontend — Per-File Documentation Index

One Markdown file for each frontend page, component, service, guard, interceptor, pipe, model, layout piece, environment file, style file, and configuration section. Structural sections (component metadata, dependencies, fields, methods, template bindings) are extracted from the Angular TypeScript and HTML sources. Source paths are relative to `Bizora-Client/`.

Total files: **70**.

[Back to main documentation index](../../../docs/README.md)

## Sections & Config

| Document | Kind | Source file(s) |
|---|---|---|
| [main.ts (Angular bootstrap)](src/main.md) | bootstrap | `src/main.ts` |
| [index.html](src/index.html.md) | section | `src/index.html` |
| [global.scss](src/global.scss.md) | style | `src/global.scss` |
| [theme/variables.scss](src/theme/variables.scss.md) | style | `src/theme/variables.scss` |
| [Environments](src/environments/environment.md) | config | `src/environments/environment.ts`, `src/environments/environment.prod.ts` |
| [test-setup.ts](src/test-setup.md) | test | `src/test-setup.ts` |
| [assets/shapes.svg](src/assets/shapes.md) | asset | `src/assets/shapes.svg` |
| [Frontend configuration files](sections/config.md) | config | `angular.json`, `package.json` (+5) |

## App Root

| Document | Kind | Source file(s) |
|---|---|---|
| [AppComponent](app/app.component.md) | component | `src/app/app.component.ts`, `src/app/app.component.html` (+1) |
| [Application routes](app/app.routes.md) | routes | `src/app/app.routes.ts` |

## Core / Guards & Interceptors

| Document | Kind | Source file(s) |
|---|---|---|
| [authGuard and guestGuard](app/core/guards/auth.guard.md) | guard | `src/app/core/guards/auth.guard.ts` |
| [authInterceptor](app/core/interceptors/auth.interceptor.md) | interceptor | `src/app/core/interceptors/auth.interceptor.ts` |
| [loadingInterceptor](app/core/interceptors/loading.interceptor.md) | interceptor | `src/app/core/interceptors/loading.interceptor.ts` |

## Core / Layout

| Document | Kind | Source file(s) |
|---|---|---|
| [MainLayoutComponent](app/core/layout/main-layout/main-layout.component.md) | component | `src/app/core/layout/main-layout/main-layout.component.ts`, `src/app/core/layout/main-layout/main-layout.component.html` (+1) |
| [SidebarComponent](app/core/layout/sidebar/sidebar.component.md) | component | `src/app/core/layout/sidebar/sidebar.component.ts`, `src/app/core/layout/sidebar/sidebar.component.html` (+1) |
| [HeaderComponent](app/core/layout/header/header.component.md) | component | `src/app/core/layout/header/header.component.ts`, `src/app/core/layout/header/header.component.html` (+1) |
| [MobileNavigationComponent](app/core/layout/mobile-navigation/mobile-navigation.component.md) | component | `src/app/core/layout/mobile-navigation/mobile-navigation.component.ts`, `src/app/core/layout/mobile-navigation/mobile-navigation.component.html` (+1) |

## Core / Models

| Document | Kind | Source file(s) |
|---|---|---|
| [Business models](app/core/models/business.model.md) | model | `src/app/core/models/business.model.ts` |
| [Navigation model](app/core/models/navigation.model.md) | model | `src/app/core/models/navigation.model.ts` |

## Core / Services

| Document | Kind | Source file(s) |
|---|---|---|
| [AuthService](app/core/services/auth.service.md) | service | `src/app/core/services/auth.service.ts` |
| [BizoraDataService](app/core/services/bizora-data.service.md) | service | `src/app/core/services/bizora-data.service.ts` |
| [SubscriptionService](app/core/services/subscription.service.md) | service | `src/app/core/services/subscription.service.ts` |
| [LayoutService](app/core/services/layout.service.md) | service | `src/app/core/services/layout.service.ts` |
| [LoadingService](app/core/services/loading.service.md) | service | `src/app/core/services/loading.service.ts` |
| [ThemeService](app/core/services/theme.service.md) | service | `src/app/core/services/theme.service.ts` |

## Features / Auth

| Document | Kind | Source file(s) |
|---|---|---|
| [AuthShellComponent](app/features/auth/auth-shell.component.md) | component | `src/app/features/auth/auth-shell.component.ts` |
| [LoginPage](app/features/auth/login.page.md) | page | `src/app/features/auth/login.page.ts` |
| [RegisterPage](app/features/auth/register.page.md) | page | `src/app/features/auth/register.page.ts` |
| [ForgotPasswordPage](app/features/auth/forgot-password.page.md) | page | `src/app/features/auth/forgot-password.page.ts` |

## Features / Dashboard

| Document | Kind | Source file(s) |
|---|---|---|
| [DashboardPage](app/features/dashboard/dashboard.page.md) | page | `src/app/features/dashboard/dashboard.page.ts`, `src/app/features/dashboard/dashboard.page.html` (+1) |

## Features / Assistant

| Document | Kind | Source file(s) |
|---|---|---|
| [AssistantPage](app/features/assistant/assistant.page.md) | page | `src/app/features/assistant/assistant.page.ts` |
| [AssistantService](app/features/assistant/assistant.service.md) | service | `src/app/features/assistant/assistant.service.ts` |

## Features / Orders

| Document | Kind | Source file(s) |
|---|---|---|
| [OrdersListPage](app/features/orders/orders-list.page.md) | page | `src/app/features/orders/orders-list.page.ts` |
| [OrderFormPage](app/features/orders/order-form.page.md) | page | `src/app/features/orders/order-form.page.ts` |
| [OrderDetailPage](app/features/orders/order-detail.page.md) | page | `src/app/features/orders/order-detail.page.ts` |

## Features / Customers

| Document | Kind | Source file(s) |
|---|---|---|
| [CustomersListPage](app/features/customers/customers-list.page.md) | page | `src/app/features/customers/customers-list.page.ts` |
| [CustomerFormPage](app/features/customers/customer-form.page.md) | page | `src/app/features/customers/customer-form.page.ts` |
| [CustomerDetailPage](app/features/customers/customer-detail.page.md) | page | `src/app/features/customers/customer-detail.page.ts` |
| [CustomersPage (legacy placeholder)](app/features/customers/customers.page.md) | page (unused) | `src/app/features/customers/customers.page.ts` |

## Features / Products

| Document | Kind | Source file(s) |
|---|---|---|
| [ProductsListPage](app/features/products/products-list.page.md) | page | `src/app/features/products/products-list.page.ts` |
| [ProductFormPage](app/features/products/product-form.page.md) | page | `src/app/features/products/product-form.page.ts` |
| [ProductDetailPage](app/features/products/product-detail.page.md) | page | `src/app/features/products/product-detail.page.ts` |
| [ProductsPage (legacy placeholder)](app/features/products/products.page.md) | page (unused) | `src/app/features/products/products.page.ts` |

## Features / Inventory

| Document | Kind | Source file(s) |
|---|---|---|
| [InventoryPage](app/features/inventory/inventory.page.md) | page | `src/app/features/inventory/inventory.page.ts` |

## Features / Quotations

| Document | Kind | Source file(s) |
|---|---|---|
| [QuotationsListPage](app/features/quotations/quotations-list.page.md) | page | `src/app/features/quotations/quotations-list.page.ts` |
| [QuotationFormPage](app/features/quotations/quotation-form.page.md) | page | `src/app/features/quotations/quotation-form.page.ts` |
| [QuotationDetailPage](app/features/quotations/quotation-detail.page.md) | page | `src/app/features/quotations/quotation-detail.page.ts` |
| [QuotationsPage (legacy placeholder)](app/features/quotations/quotations.page.md) | page (unused) | `src/app/features/quotations/quotations.page.ts` |

## Features / Invoices

| Document | Kind | Source file(s) |
|---|---|---|
| [InvoicesPage](app/features/invoices/invoices.page.md) | page | `src/app/features/invoices/invoices.page.ts` |

## Features / Accounting

| Document | Kind | Source file(s) |
|---|---|---|
| [AccountingPage](app/features/accounting/accounting.page.md) | page | `src/app/features/accounting/accounting.page.ts` |

## Features / Analytics

| Document | Kind | Source file(s) |
|---|---|---|
| [AnalyticsPage](app/features/analytics/analytics.page.md) | page | `src/app/features/analytics/analytics.page.ts` |

## Features / Content Studio

| Document | Kind | Source file(s) |
|---|---|---|
| [ContentStudioPage](app/features/content-studio/content-studio.page.md) | page | `src/app/features/content-studio/content-studio.page.ts` |

## Features / Plans

| Document | Kind | Source file(s) |
|---|---|---|
| [PlansPage](app/features/plans/plans.page.md) | page | `src/app/features/plans/plans.page.ts` |

## Features / Settings

| Document | Kind | Source file(s) |
|---|---|---|
| [SettingsPage](app/features/settings/settings.page.md) | page | `src/app/features/settings/settings.page.ts` |

## Features / Sales

| Document | Kind | Source file(s) |
|---|---|---|
| [SalesPage (legacy placeholder)](app/features/sales/sales.page.md) | page (unused) | `src/app/features/sales/sales.page.ts` |

## Features / Home (legacy)

| Document | Kind | Source file(s) |
|---|---|---|
| [HomePage (legacy starter page)](app/home/home.page.md) | page (unused) | `src/app/home/home.page.ts`, `src/app/home/home.page.html` (+2) |

## Shared / Components

| Document | Kind | Source file(s) |
|---|---|---|
| [ActionSpinnerComponent](app/shared/components/action-spinner/action-spinner.component.md) | component | `src/app/shared/components/action-spinner/action-spinner.component.ts` |
| [ChartContainerComponent](app/shared/components/chart-container/chart-container.component.md) | component | `src/app/shared/components/chart-container/chart-container.component.ts` |
| [ConfirmDialogComponent](app/shared/components/confirm-dialog/confirm-dialog.component.md) | component | `src/app/shared/components/confirm-dialog/confirm-dialog.component.ts` |
| [EmptyStateComponent](app/shared/components/empty-state/empty-state.component.md) | component | `src/app/shared/components/empty-state/empty-state.component.ts` |
| [FileUploaderComponent](app/shared/components/file-uploader/file-uploader.component.md) | component | `src/app/shared/components/file-uploader/file-uploader.component.ts` |
| [KpiCardComponent](app/shared/components/kpi-card/kpi-card.component.md) | component | `src/app/shared/components/kpi-card/kpi-card.component.ts` |
| [LoadingSkeletonComponent](app/shared/components/loading-skeleton/loading-skeleton.component.md) | component | `src/app/shared/components/loading-skeleton/loading-skeleton.component.ts` |
| [PageHeaderComponent](app/shared/components/page-header/page-header.component.md) | component | `src/app/shared/components/page-header/page-header.component.ts` |
| [PagePlaceholderComponent](app/shared/components/page-placeholder/page-placeholder.component.md) | component | `src/app/shared/components/page-placeholder/page-placeholder.component.ts`, `src/app/shared/components/page-placeholder/page-placeholder.component.html` (+1) |
| [ResponsiveDataViewComponent<T>](app/shared/components/responsive-data-view/responsive-data-view.component.md) | component | `src/app/shared/components/responsive-data-view/responsive-data-view.component.ts` |
| [StatusBadgeComponent](app/shared/components/status-badge/status-badge.component.md) | component | `src/app/shared/components/status-badge/status-badge.component.ts` |

## Shared / Pipes

| Document | Kind | Source file(s) |
|---|---|---|
| [TomanPipe](app/shared/pipes/toman.pipe.md) | pipe | `src/app/shared/pipes/toman.pipe.ts` |
| [SimpleMarkdownPipe](app/shared/pipes/simple-markdown.pipe.md) | pipe | `src/app/shared/pipes/simple-markdown.pipe.ts` |

## Shared / Services

| Document | Kind | Source file(s) |
|---|---|---|
| [HighchartsService](app/shared/services/highcharts.service.md) | service | `src/app/shared/services/highcharts.service.ts` |

See also [FRONTEND_CODEBASE.md](../FRONTEND_CODEBASE.md) for the consolidated reference, and [the main documentation index](../../../docs/README.md).
