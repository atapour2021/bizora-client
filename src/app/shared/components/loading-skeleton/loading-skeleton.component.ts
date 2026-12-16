import { Component, input } from '@angular/core';

@Component({
  selector: 'app-loading-skeleton',
  standalone: true,
  template: `
    <div class="skeleton-list">
      @for (row of rowsArray(); track $index) {
        <div class="skeleton-card">
          <div class="sk-line sk-title"></div>
          <div class="sk-line sk-sub"></div>
          <div class="sk-line sk-short"></div>
        </div>
      }
    </div>
  `,
  styles: [`
    .skeleton-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
      width: 100%;
    }
    .skeleton-card {
      background: var(--bizora-bg-surface);
      border: 1px solid var(--bizora-border-color);
      border-radius: var(--bizora-radius-md);
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .sk-line {
      height: 12px;
      border-radius: 6px;
      background: linear-gradient(
        90deg,
        var(--bizora-bg-subtle) 25%,
        var(--bizora-bg-hover) 50%,
        var(--bizora-bg-subtle) 75%
      );
      background-size: 200% 100%;
      animation: bizora-shimmer 1.3s infinite linear;
    }
    .sk-title { width: 45%; height: 15px; }
    .sk-sub { width: 75%; }
    .sk-short { width: 30%; }
    @keyframes bizora-shimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }
  `],
})
export class LoadingSkeletonComponent {
  readonly rows = input<number>(4);

  rowsArray(): number[] {
    return Array.from({ length: this.rows() }, (_, i) => i);
  }
}
