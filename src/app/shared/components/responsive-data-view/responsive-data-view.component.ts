import { NgTemplateOutlet } from '@angular/common';
import { Component, TemplateRef, contentChild, inject, input } from '@angular/core';
import { LayoutService } from '../../../core/services/layout.service';
import { EmptyStateComponent } from '../empty-state/empty-state.component';

@Component({
  selector: 'app-responsive-data-view',
  standalone: true,
  imports: [NgTemplateOutlet, EmptyStateComponent],
  template: `
    @if (items().length === 0) {
      <app-empty-state
        [title]="emptyTitle()"
        [description]="emptyDescription()"
        [icon]="emptyIcon()"
      />
    } @else if (layoutService.isMobile()) {
      <div class="mobile-cards-list">
        @for (item of items(); track trackByFn()(item, $index)) {
          @if (mobileCardTemplate(); as tpl) {
            <ng-container *ngTemplateOutlet="tpl; context: { $implicit: item, index: $index }" />
          }
        }
      </div>
    } @else {
      <div class="desktop-table-card">
        <ng-content select="[desktopTable]" />
      </div>
    }
  `,
  styles: [`
    .mobile-cards-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
      width: 100%;
    }
    .desktop-table-card {
      background: var(--bizora-bg-surface);
      border: 1px solid var(--bizora-border-color);
      border-radius: var(--bizora-radius-md);
      overflow-x: auto;
      box-shadow: var(--bizora-shadow-sm);
    }
  `],
})
export class ResponsiveDataViewComponent<T> {
  readonly layoutService = inject(LayoutService);

  readonly items = input.required<readonly T[]>();
  readonly emptyTitle = input<string>('موردی یافت نشد');
  readonly emptyDescription = input<string>('اطلاعاتی برای نمایش وجود ندارد.');
  readonly emptyIcon = input<string>('inbox');
  readonly trackByFn = input<(item: T, index: number) => unknown>((item: T, index: number) => {
    if (item && typeof item === 'object' && 'id' in item) {
      return (item as { id: unknown }).id;
    }
    return index;
  });

  readonly mobileCardTemplate = contentChild<TemplateRef<{ $implicit: T; index: number }>>('mobileCard');
}
