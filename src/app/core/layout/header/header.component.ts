import { HttpClient } from '@angular/common/http';
import { Component, OnInit, computed, inject, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Router, RouterLink } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { NotificationItem } from '../../models/navigation.model';
import { AuthService } from '../../services/auth.service';
import { BizoraDataService } from '../../services/bizora-data.service';
import { LayoutService } from '../../services/layout.service';
import { ThemeService } from '../../services/theme.service';

interface SearchResultItem {
  label: string;
  sublabel: string;
  route: string[];
  icon: string;
}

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
export class HeaderComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly data = inject(BizoraDataService);
  readonly authService = inject(AuthService);
  readonly layoutService = inject(LayoutService);
  readonly themeService = inject(ThemeService);

  readonly mobileMenuClicked = output<void>();
  readonly searchQuery = signal<string>('');
  readonly notifications = signal<NotificationItem[]>([]);

  readonly unreadCount = computed(() => this.notifications().filter((n) => !n.read).length);

  readonly userDisplayName = computed(() => this.authService.currentUser()?.fullName ?? 'سارا محمدی');
  readonly userEmail = computed(() => this.authService.currentUser()?.email ?? 'sara@bizora.ai');
  readonly userInitials = computed(() => {
    const parts = this.userDisplayName().trim().split(/\s+/);
    if (parts.length >= 2) return `${parts[0][0]}.${parts[1][0]}`;
    return parts[0]?.slice(0, 2) || 'ب';
  });

  readonly searchResults = computed<SearchResultItem[]>(() => {
    const q = this.searchQuery().trim().toLowerCase();
    if (!q) return [];
    const results: SearchResultItem[] = [];
    for (const o of this.data.orders()) {
      if (o.orderNumber.toLowerCase().includes(q) || o.customerName.toLowerCase().includes(q)) {
        results.push({ label: o.orderNumber, sublabel: `سفارش • ${o.customerName}`, route: ['/orders', o.id], icon: 'shopping_cart' });
      }
    }
    for (const c of this.data.customers()) {
      if (c.name.toLowerCase().includes(q) || c.phone.includes(q)) {
        results.push({ label: c.name, sublabel: `مشتری • ${c.phone}`, route: ['/customers', c.id], icon: 'person' });
      }
    }
    for (const p of this.data.products()) {
      if (p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)) {
        results.push({ label: p.name, sublabel: `محصول • ${p.sku}`, route: ['/products', p.id], icon: 'inventory_2' });
      }
    }
    return results.slice(0, 6);
  });

  ngOnInit(): void {
    this.http.get<NotificationItem[]>(`${environment.apiUrl}/notifications`).subscribe({
      next: (list) => this.notifications.set(list),
    });
  }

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

  navigateToResult(route: string[]): void {
    this.clearSearch();
    void this.router.navigate(route);
  }

  markAllAsRead(): void {
    this.http.patch(`${environment.apiUrl}/notifications/read-all`, {}).subscribe({
      next: () => this.notifications.update((list) => list.map((item) => ({ ...item, read: true }))),
    });
  }

  markAsRead(id: string): void {
    this.http.patch(`${environment.apiUrl}/notifications/${id}/read`, {}).subscribe({
      next: () =>
        this.notifications.update((list) =>
          list.map((item) => (item.id === id ? { ...item, read: true } : item))
        ),
    });
  }

  onLogout(): void {
    this.authService.logout();
    void this.router.navigate(['/login']);
  }
}
