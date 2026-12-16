import { HttpClient } from '@angular/common/http';
import { Component, OnInit, computed, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import * as Highcharts from 'highcharts';
import { environment } from '../../../environments/environment';
import { ChartContainerComponent } from '../../shared/components/chart-container/chart-container.component';
import { KpiCardComponent } from '../../shared/components/kpi-card/kpi-card.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { TomanPipe } from '../../shared/pipes/toman.pipe';

interface AnalyticsSummaryDto {
  revenue: number;
  netProfit: number;
  profitMargin: number;
  avgOrderValue: number;
  categoryShare: Array<{ name: string; y: number }>;
  topProducts: Array<{ name: string; salesCount: number }>;
}

@Component({
  selector: 'app-analytics-page',
  standalone: true,
  imports: [
    FormsModule,
    MatButtonModule,
    MatButtonToggleModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    PageHeaderComponent,
    KpiCardComponent,
    ChartContainerComponent,
    TomanPipe,
  ],
  template: `
    <app-page-header
      title="تحلیل و گزارش فروش"
      subtitle="داشبورد جامع هوش تجاری و پیش‌بینی روندها"
      [breadcrumb]="['بیزورا', 'هوش تجاری', 'تحلیل و گزارش فروش']"
    >
      <mat-button-toggle-group [value]="range()" (change)="range.set($event.value)">
        <mat-button-toggle value="3m">۳ ماه</mat-button-toggle>
        <mat-button-toggle value="6m">۶ ماه</mat-button-toggle>
        <mat-button-toggle value="12m">۱۲ ماه</mat-button-toggle>
      </mat-button-toggle-group>
    </app-page-header>

    <div class="ai-ask-card">
      <mat-form-field appearance="outline" class="ask-input">
        <mat-label>سوال تحلیلی از هوش مصنوعی بپرسید...</mat-label>
        <input matInput [ngModel]="aiQuestion()" (ngModelChange)="aiQuestion.set($event)" (keyup.enter)="askAi()" />
      </mat-form-field>
      <button mat-flat-button color="primary" type="button" (click)="askAi()">تحلیل</button>
      @if (aiAnswer()) {
        <div class="ai-answer">{{ aiAnswer() }}</div>
      }
    </div>

    <div class="kpi-row">
      <app-kpi-card label="درآمد کل" [value]="summary().revenue | toman" icon="payments" [changePercent]="18" />
      <app-kpi-card label="سود خالص" [value]="summary().netProfit | toman" icon="savings" [changePercent]="21.7" />
      <app-kpi-card label="حاشیه سود" [value]="summary().profitMargin + '٪'" icon="percent" [changePercent]="2.4" />
      <app-kpi-card label="میانگین ارزش سفارش" [value]="summary().avgOrderValue | toman" icon="shopping_bag" [changePercent]="5.1" />
    </div>

    <div class="charts-grid">
      <app-chart-container title="روند درآمد و پیش‌بینی AI" [height]="260" [options]="revenueChart()" />
      <app-chart-container title="تحلیل سود خالص" [height]="260" [options]="profitChart()" />
      <app-chart-container title="سفارش‌ها و جذب مشتری" [height]="260" [options]="ordersChart()" />
      <app-chart-container title="سهم دسته‌بندی‌ها" [height]="260" [options]="categoryChart()" />
      <app-chart-container title="کانال‌های فروش" [height]="260" [options]="channelsChart()" />
      <app-chart-container title="محصولات برتر" [height]="260" [options]="topProductsChart()" />
    </div>
  `,
  styles: [`
    .ai-ask-card { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; background: var(--bizora-bg-surface); border: 1px solid var(--bizora-border-color); border-radius: var(--bizora-radius-md); padding: 14px; margin-bottom: 16px; .ask-input { flex: 1; min-width: 240px; } }
    .ai-answer { width: 100%; padding: 10px; border-radius: var(--bizora-radius-sm); background: var(--bizora-primary-soft); color: var(--bizora-primary); font-size: 0.84rem; }
    .kpi-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 12px; margin-bottom: 16px; }
    .charts-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; @media (max-width: 960px) { grid-template-columns: 1fr; } }
  `],
})
export class AnalyticsPage implements OnInit {
  private readonly http = inject(HttpClient);
  readonly range = signal<'3m' | '6m' | '12m'>('6m');
  readonly aiQuestion = signal('');
  readonly aiAnswer = signal('');
  readonly summary = signal<AnalyticsSummaryDto>({
    revenue: 0,
    netProfit: 0,
    profitMargin: 18,
    avgOrderValue: 0,
    categoryShare: [],
    topProducts: [],
  });

  constructor() {
    effect(() => {
      const r = this.range();
      this.loadSummary(r);
    });
  }

  ngOnInit(): void {
    this.loadSummary(this.range());
  }

  private loadSummary(range: string): void {
    this.http
      .get<AnalyticsSummaryDto>(`${environment.apiUrl}/analytics/summary?range=${range}`)
      .subscribe({
        next: (res) => this.summary.set(res),
      });
  }

  readonly revenueChart = computed<Highcharts.Options>(() => ({
    chart: { type: 'areaspline' },
    xAxis: { categories: ['تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر'] },
    series: [
      { name: 'درآمد واقعی', type: 'areaspline', color: '#5b4df7', fillOpacity: 0.12, data: [240, 275, 290, 310, 295, 342] },
      { name: 'پیش‌بینی AI', type: 'spline', color: '#10b981', dashStyle: 'ShortDash', data: [235, 270, 295, 305, 315, 360] },
    ],
  }));

  readonly profitChart = computed<Highcharts.Options>(() => ({
    chart: { type: 'column' },
    xAxis: { categories: ['تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر'] },
    series: [{ name: 'سود خالص (میلیون تومان)', type: 'column', color: '#10b981', data: [42, 48, 51, 55, 52, 59] }],
  }));

  readonly ordersChart = computed<Highcharts.Options>(() => ({
    chart: { type: 'line' },
    xAxis: { categories: ['تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر'] },
    series: [
      { name: 'سفارش‌ها', type: 'line', color: '#5b4df7', data: [320, 360, 410, 440, 452, 528] },
      { name: 'مشتریان جدید', type: 'line', color: '#f59e0b', data: [45, 52, 60, 68, 74, 87] },
    ],
  }));

  readonly categoryChart = computed<Highcharts.Options>(() => ({
    chart: { type: 'pie' },
    series: [{
      name: 'سهم درآمد',
      type: 'pie',
      innerSize: '55%',
      data: this.summary().categoryShare.length > 0
        ? this.summary().categoryShare
        : [
            { name: 'لپ‌تاپ و کامپیوتر', y: 52 },
            { name: 'لوازم جانبی', y: 28 },
            { name: 'گجت پوشیدنی', y: 20 },
          ],
    }],
  }));

  readonly channelsChart = computed<Highcharts.Options>(() => ({
    chart: { type: 'bar' },
    xAxis: { categories: ['وب‌سایت', 'اینستاگرام', 'دستیار هوشمند', 'حضوری', 'تلفنی'] },
    series: [{ name: 'فروش (٪)', type: 'bar', color: '#5b4df7', data: [42, 31, 14, 8, 5] }],
  }));

  readonly topProductsChart = computed<Highcharts.Options>(() => {
    const top = this.summary().topProducts;
    return {
      chart: { type: 'column' },
      xAxis: { categories: top.length > 0 ? top.map((p) => p.name) : ['لپ‌تاپ Pro 15', 'هدفون بی‌سیم'] },
      series: [{ name: 'تعداد فروش', type: 'column', color: '#7c6ff9', data: top.length > 0 ? top.map((p) => p.salesCount) : [48, 134] }],
    };
  });

  askAi(): void {
    const q = this.aiQuestion().trim();
    if (!q) return;
    this.http.post<{ answer: string }>(`${environment.apiUrl}/analytics/ask`, { question: q }).subscribe({
      next: (res) => this.aiAnswer.set(res.answer),
    });
  }
}
