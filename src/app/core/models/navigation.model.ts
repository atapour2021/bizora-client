export interface NavItem {
  id: string;
  label: string;
  route: string;
  icon: string;
  badge?: number;
}

export interface NavGroup {
  id: string;
  label: string;
  items: NavItem[];
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  icon: string;
}

export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'overview',
    label: 'نمای کلی',
    items: [
      { id: 'dashboard', label: 'داشبورد', route: '/dashboard', icon: 'dashboard' },
      { id: 'assistant', label: 'دستیار فروش هوشمند', route: '/assistant', icon: 'auto_awesome', badge: 3 },
    ],
  },
  {
    id: 'operations',
    label: 'عملیات',
    items: [
      { id: 'sales', label: 'فروش و سفارش‌ها', route: '/orders', icon: 'shopping_cart' },
      { id: 'customers', label: 'مشتریان', route: '/customers', icon: 'group' },
      { id: 'products', label: 'محصولات', route: '/products', icon: 'inventory_2' },
      { id: 'inventory', label: 'انبار', route: '/inventory', icon: 'warehouse' },
      { id: 'quotations', label: 'پیش‌فاکتور و فاکتور', route: '/quotations', icon: 'receipt_long' },
      { id: 'accounting', label: 'حسابداری و مالی', route: '/accounting', icon: 'account_balance' },
    ],
  },
  {
    id: 'intelligence',
    label: 'هوش تجاری',
    items: [
      { id: 'analytics', label: 'تحلیل و گزارش فروش', route: '/analytics', icon: 'analytics' },
      { id: 'content-studio', label: 'استودیوی تولید محتوا', route: '/content-studio', icon: 'edit_note' },
    ],
  },
  {
    id: 'system',
    label: 'سیستم',
    items: [
      { id: 'plans', label: 'پلن‌ها و اشتراک', route: '/plans', icon: 'workspace_premium' },
      { id: 'settings', label: 'تنظیمات', route: '/settings', icon: 'settings' },
    ],
  },
];

export const MOBILE_PRIMARY_TABS: NavItem[] = [
  { id: 'dashboard', label: 'داشبورد', route: '/dashboard', icon: 'dashboard' },
  { id: 'sales', label: 'سفارش‌ها', route: '/orders', icon: 'shopping_cart' },
  { id: 'assistant', label: 'دستیار', route: '/assistant', icon: 'auto_awesome' },
  { id: 'customers', label: 'مشتریان', route: '/customers', icon: 'group' },
];
