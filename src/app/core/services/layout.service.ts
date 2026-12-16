import { BreakpointObserver } from '@angular/cdk/layout';
import { Injectable, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LayoutService {
  private readonly breakpointObserver = inject(BreakpointObserver);

  readonly isMobile = toSignal(
    this.breakpointObserver.observe('(max-width: 767.98px)').pipe(map((res) => res.matches)),
    { initialValue: false }
  );

  readonly isTablet = toSignal(
    this.breakpointObserver
      .observe('(min-width: 768px) and (max-width: 1023.98px)')
      .pipe(map((res) => res.matches)),
    { initialValue: false }
  );

  readonly sidebarCollapsed = signal<boolean>(false);
  readonly pageTitle = signal<string>('داشبورد');
  readonly breadcrumb = signal<string[]>(['بیزورا', 'داشبورد']);

  toggleSidebar(): void {
    this.sidebarCollapsed.update((collapsed) => !collapsed);
  }

  setPageMeta(title: string, breadcrumb: string[]): void {
    this.pageTitle.set(title);
    this.breadcrumb.set(breadcrumb);
  }
}
