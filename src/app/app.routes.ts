import type { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/guards/auth.guard';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'register',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/register.page').then((m) => m.RegisterPage),
  },
  {
    path: 'forgot-password',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./features/auth/forgot-password.page').then((m) => m.ForgotPasswordPage),
  },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard.page').then((m) => m.DashboardPage),
      },
      {
        path: 'assistant',
        loadComponent: () => import('./features/assistant/assistant.page').then((m) => m.AssistantPage),
      },
      {
        path: 'orders',
        children: [
          { path: '', loadComponent: () => import('./features/orders/orders-list.page').then((m) => m.OrdersListPage) },
          { path: 'new', loadComponent: () => import('./features/orders/order-form.page').then((m) => m.OrderFormPage) },
          { path: ':id', loadComponent: () => import('./features/orders/order-detail.page').then((m) => m.OrderDetailPage) },
          { path: ':id/edit', loadComponent: () => import('./features/orders/order-form.page').then((m) => m.OrderFormPage) },
        ],
      },
      {
        path: 'sales',
        redirectTo: 'orders',
        pathMatch: 'full',
      },
      {
        path: 'customers',
        children: [
          { path: '', loadComponent: () => import('./features/customers/customers-list.page').then((m) => m.CustomersListPage) },
          { path: 'new', loadComponent: () => import('./features/customers/customer-form.page').then((m) => m.CustomerFormPage) },
          { path: ':id', loadComponent: () => import('./features/customers/customer-detail.page').then((m) => m.CustomerDetailPage) },
          { path: ':id/edit', loadComponent: () => import('./features/customers/customer-form.page').then((m) => m.CustomerFormPage) },
        ],
      },
      {
        path: 'products',
        children: [
          { path: '', loadComponent: () => import('./features/products/products-list.page').then((m) => m.ProductsListPage) },
          { path: 'new', loadComponent: () => import('./features/products/product-form.page').then((m) => m.ProductFormPage) },
          { path: ':id', loadComponent: () => import('./features/products/product-detail.page').then((m) => m.ProductDetailPage) },
          { path: ':id/edit', loadComponent: () => import('./features/products/product-form.page').then((m) => m.ProductFormPage) },
        ],
      },
      {
        path: 'inventory',
        loadComponent: () => import('./features/inventory/inventory.page').then((m) => m.InventoryPage),
      },
      {
        path: 'quotations',
        children: [
          { path: '', loadComponent: () => import('./features/quotations/quotations-list.page').then((m) => m.QuotationsListPage) },
          { path: 'new', loadComponent: () => import('./features/quotations/quotation-form.page').then((m) => m.QuotationFormPage) },
          { path: ':id', loadComponent: () => import('./features/quotations/quotation-detail.page').then((m) => m.QuotationDetailPage) },
        ],
      },
      {
        path: 'invoices',
        loadComponent: () => import('./features/invoices/invoices.page').then((m) => m.InvoicesPage),
      },
      {
        path: 'accounting',
        loadComponent: () => import('./features/accounting/accounting.page').then((m) => m.AccountingPage),
      },
      {
        path: 'analytics',
        loadComponent: () => import('./features/analytics/analytics.page').then((m) => m.AnalyticsPage),
      },
      {
        path: 'content-studio',
        loadComponent: () => import('./features/content-studio/content-studio.page').then((m) => m.ContentStudioPage),
      },
      {
        path: 'settings',
        loadComponent: () => import('./features/settings/settings.page').then((m) => m.SettingsPage),
      },
      {
        path: 'plans',
        loadComponent: () => import('./features/plans/plans.page').then((m) => m.PlansPage),
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
