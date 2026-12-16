import { Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-kpi-card',
  standalone: true,
  imports: [MatIconModule],
  template: `
    <div class="kpi-card">
      <div class="kpi-top">
        <span class="kpi-label">{{ label() }}</span>
        <div class="kpi-icon-box">
          <mat-icon>{{ icon() }}</mat-icon>
        </div>
      </div>
      <div class="kpi-value">{{ value() }}</div>
      @if (comparison() || changePercent() !== null) {
        <div class="kpi-footer">
          @if (changePercent() !== null) {
            <span class="kpi-badge" [class.positive]="(changePercent() ?? 0) >= 0" [class.negative]="(changePercent() ?? 0) < 0">
              {{ (changePercent() ?? 0) >= 0 ? '↗' : '↘' }} {{ Math.abs(changePercent() ?? 0) }}٪
            </span>
          }
          @if (comparison()) {
            <span class="kpi-comparison">{{ comparison() }}</span>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .kpi-card {
      background: var(--bizora-bg-surface);
      border: 1px solid var(--bizora-border-color);
      border-radius: var(--bizora-radius-md);
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      box-shadow: var(--bizora-shadow-sm);
    }
    .kpi-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .kpi-label {
      font-size: 0.82rem;
      color: var(--bizora-text-secondary);
      font-weight: 500;
    }
    .kpi-icon-box {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: var(--bizora-primary-soft);
      color: var(--bizora-primary);
      display: flex;
      align-items: center;
      justify-content: center;
      mat-icon { font-size: 18px; width: 18px; height: 18px; }
    }
    .kpi-value {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--bizora-text-primary);
    }
    .kpi-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 0.74rem;
    }
    .kpi-badge {
      padding: 2px 8px;
      border-radius: 999px;
      font-weight: 600;
      &.positive { background: rgba(16, 185, 129, 0.14); color: #10b981; }
      &.negative { background: rgba(239, 68, 68, 0.14); color: #ef4444; }
    }
    .kpi-comparison {
      color: var(--bizora-text-muted);
    }
  `],
})
export class KpiCardComponent {
  protected readonly Math = Math;
  readonly label = input.required<string>();
  readonly value = input.required<string>();
  readonly icon = input<string>('insights');
  readonly comparison = input<string>('');
  readonly changePercent = input<number | null>(null);
}
