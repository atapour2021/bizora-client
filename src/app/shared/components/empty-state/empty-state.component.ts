import { Component, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [MatIconModule, MatButtonModule],
  template: `
    <div class="empty-box">
      <div class="empty-icon"><mat-icon>{{ icon() }}</mat-icon></div>
      <h3>{{ title() }}</h3>
      <p>{{ description() }}</p>
      @if (actionLabel()) {
        <button mat-flat-button color="primary" type="button" (click)="actionClicked.emit()">
          {{ actionLabel() }}
        </button>
      }
    </div>
  `,
  styles: [`
    .empty-box {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding: 40px 20px;
      gap: 10px;
      h3 { margin: 0; font-size: 1rem; font-weight: 600; color: var(--bizora-text-primary); }
      p { margin: 0; font-size: 0.85rem; color: var(--bizora-text-secondary); max-width: 360px; }
    }
    .empty-icon {
      width: 52px;
      height: 52px;
      border-radius: 14px;
      background: var(--bizora-primary-soft);
      color: var(--bizora-primary);
      display: flex;
      align-items: center;
      justify-content: center;
    }
  `],
})
export class EmptyStateComponent {
  readonly title = input<string>('موردی یافت نشد');
  readonly description = input<string>('اطلاعاتی برای نمایش وجود ندارد.');
  readonly icon = input<string>('inbox');
  readonly actionLabel = input<string>('');
  readonly actionClicked = output<void>();
}
