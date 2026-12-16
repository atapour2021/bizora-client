import { Component, OnInit, inject, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { LayoutService } from '../../../core/services/layout.service';

@Component({
  selector: 'app-page-placeholder',
  standalone: true,
  imports: [MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './page-placeholder.component.html',
  styleUrl: './page-placeholder.component.scss',
})
export class PagePlaceholderComponent implements OnInit {
  private readonly layoutService = inject(LayoutService);

  readonly title = input.required<string>();
  readonly description = input<string>('این بخش در حال آماده‌سازی است و به زودی با امکانات کامل در دسترس خواهد بود.');
  readonly icon = input<string>('construction');
  readonly breadcrumb = input<string[]>([]);

  ngOnInit(): void {
    const crumbs = this.breadcrumb().length > 0 ? this.breadcrumb() : ['بیزورا', this.title()];
    this.layoutService.setPageMeta(this.title(), crumbs);
  }
}
