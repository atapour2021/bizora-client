import { Component, OnInit, inject, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { LayoutService } from '../../../core/services/layout.service';

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [MatIconModule],
  template: `
    <div class="page-header-bar">
      <div class="page-header-info">
        <h1>{{ title() }}</h1>
        @if (subtitle()) {
          <p>{{ subtitle() }}</p>
        }
      </div>
      <div class="page-header-actions">
        <ng-content />
      </div>
    </div>
  `,
  styles: [`
    .page-header-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 18px;
    }
    .page-header-info {
      h1 { margin: 0; font-size: 1.3rem; font-weight: 700; color: var(--bizora-text-primary); }
      p { margin: 4px 0 0; font-size: 0.82rem; color: var(--bizora-text-secondary); }
    }
    .page-header-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
  `],
})
export class PageHeaderComponent implements OnInit {
  private readonly layoutService = inject(LayoutService);
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
  readonly breadcrumb = input<string[]>([]);

  ngOnInit(): void {
    const crumbs = this.breadcrumb().length > 0 ? this.breadcrumb() : ['بیزورا', this.title()];
    this.layoutService.setPageMeta(this.title(), crumbs);
  }
}
