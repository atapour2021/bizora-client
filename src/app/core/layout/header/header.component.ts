import { Component, computed, inject, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { NotificationItem } from '../../models/navigation.model';
import { LayoutService } from '../../services/layout.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    MatIconModule,
    MatButtonModule,
    MatBadgeModule,
    MatMenuModule,
    MatDividerModule,
    MatTooltipModule,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  readonly layoutService = inject(LayoutService);
  readonly themeService = inject(ThemeService);

  readonly mobileMenuClicked = output<void>();
  readonly searchQuery = signal<string>('');

  readonly notifications = signal<NotificationItem[]>([
    {
      id: '1',
      title: 'سفارش جدید ثبت شد',
      description: 'سفارش #۴۸۲۱ به مبلغ ۴,۲۰۰,۰۰۰ تومان ثبت گردید.',
      time: '۵ دقیقه پیش',
      read: false,
      icon: 'shopping_bag',
    },
    {
      id: '2',
      title: 'هشدار موجودی انبار',
      description: 'موجودی ۳ محصول به آستانه اتمام رسیده است.',
      time: '۲۵ دقیقه پیش',
      read: false,
      icon: 'inventory_2',
    },
    {
      id: '3',
      title: 'تحلیل هوشمند آماده است',
      description: 'گزارش فروش هفته گذشته توسط دستیار هوشمند تولید شد.',
      time: '۲ ساعت پیش',
      read: true,
      icon: 'auto_awesome',
    },
  ]);

  readonly unreadCount = computed(() => this.notifications().filter((n) => !n.read).length);

  onToggleSidebar(): void {
    if (this.layoutService.isMobile()) {
      this.mobileMenuClicked.emit();
    } else {
      this.layoutService.toggleSidebar();
    }
  }

  clearSearch(): void {
    this.searchQuery.set('');
  }

  markAllAsRead(): void {
    this.notifications.update((list) => list.map((item) => ({ ...item, read: true })));
  }

  markAsRead(id: string): void {
    this.notifications.update((list) =>
      list.map((item) => (item.id === id ? { ...item, read: true } : item))
    );
  }
}
