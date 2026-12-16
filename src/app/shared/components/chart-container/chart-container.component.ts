import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  effect,
  inject,
  input,
  viewChild,
} from '@angular/core';
import * as Highcharts from 'highcharts';
import { ThemeService } from '../../../core/services/theme.service';
import { HighchartsService } from '../../services/highcharts.service';

@Component({
  selector: 'app-chart-container',
  standalone: true,
  template: `
    <div class="chart-card">
      @if (title()) {
        <div class="chart-header">
          <div>
            <h3 class="chart-title">{{ title() }}</h3>
            @if (subtitle()) {
              <p class="chart-subtitle">{{ subtitle() }}</p>
            }
          </div>
          <ng-content select="[chart-actions]" />
        </div>
      }
      <div #chartHost class="chart-host" [style.height.px]="height()"></div>
    </div>
  `,
  styles: [`
    .chart-card {
      background: var(--bizora-bg-surface);
      border: 1px solid var(--bizora-border-color);
      border-radius: var(--bizora-radius-md);
      padding: 16px;
      box-shadow: var(--bizora-shadow-sm);
    }
    .chart-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 12px;
    }
    .chart-title { margin: 0; font-size: 0.95rem; font-weight: 700; color: var(--bizora-text-primary); }
    .chart-subtitle { margin: 2px 0 0; font-size: 0.78rem; color: var(--bizora-text-secondary); }
    .chart-host { width: 100%; }
  `],
})
export class ChartContainerComponent implements AfterViewInit, OnDestroy {
  private readonly highchartsService = inject(HighchartsService);
  private readonly themeService = inject(ThemeService);
  private readonly chartHost = viewChild.required<ElementRef<HTMLDivElement>>('chartHost');
  private chartInstance: Highcharts.Chart | null = null;

  readonly title = input<string>('');
  readonly subtitle = input<string>('');
  readonly height = input<number>(280);
  readonly options = input.required<Highcharts.Options>();

  constructor() {
    effect(() => {
      // Track both chart options and theme changes
      this.themeService.isDark();
      const merged = this.highchartsService.mergeOptions(this.options());
      if (this.chartInstance) {
        this.chartInstance.update(merged, true, true);
      }
    });
  }

  ngAfterViewInit(): void {
    const merged = this.highchartsService.mergeOptions(this.options());
    this.chartInstance = this.highchartsService.engine.chart(
      this.chartHost().nativeElement,
      merged
    );
  }

  ngOnDestroy(): void {
    this.chartInstance?.destroy();
    this.chartInstance = null;
  }
}
