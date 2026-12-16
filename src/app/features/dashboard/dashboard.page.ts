import { Component, computed, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import * as Highcharts from 'highcharts';
import { BizoraDataService } from '../../core/services/bizora-data.service';
import { ChartContainerComponent } from '../../shared/components/chart-container/chart-container.component';
import { KpiCardComponent } from '../../shared/components/kpi-card/kpi-card.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { TomanPipe } from '../../shared/pipes/toman.pipe';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [
    RouterLink,
    MatButtonModule,
    MatButtonToggleModule,
    MatIconModule,
    PageHeaderComponent,
    KpiCardComponent,
    ChartContainerComponent,
    StatusBadgeComponent,
    TomanPipe,
  ],
  templateUrl: './dashboard.page.html',
  styleUrl: './dashboard.page.scss',
})
export class DashboardPage {
  readonly data = inject(BizoraDataService);
  readonly period = signal<'daily' | 'monthly'>('monthly');

  readonly recentOrders = computed(() => this.data.orders().slice(0, 5));
  readonly alertProducts = computed(() =>
    this.data.products().filter((p) => this.data.getProductStockStatus(p) !== 'in_stock')
  );
  readonly topProducts = computed(() =>
    [...this.data.products()].sort((a, b) => b.salesCount - a.salesCount).slice(0, 4)
  );
  readonly recentCustomers = computed(() => this.data.customers().slice(0, 4));

  readonly salesChartOptions = computed<Highcharts.Options>(() => {
    const isMonthly = this.period() === 'monthly';
    return {
      chart: { type: 'areaspline' },
      xAxis: {
        categories: isMonthly
          ? ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور']
          : ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'],
      },
      yAxis: { title: { text: 'میلیون تومان' } },
      series: [
        {
          name: 'دوره جاری',
          type: 'areaspline',
          color: '#5b4df7',
          fillOpacity: 0.14,
          data: isMonthly ? [210, 245, 230, 290, 315, 342] : [18, 24, 21, 32, 28, 39, 35],
        },
        {
          name: 'دوره قبل',
          type: 'spline',
          color: '#9ca3af',
          dashStyle: 'ShortDash',
          data: isMonthly ? [180, 200, 215, 240, 265, 290] : [15, 19, 18, 25, 24, 30, 28],
        },
      ],
    };
  });
}
