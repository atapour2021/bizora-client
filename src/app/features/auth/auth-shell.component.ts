import { Component, inject, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-auth-shell',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, MatTooltipModule],
  template: `
    <div class="auth-page">
      <button
        mat-icon-button
        type="button"
        class="theme-btn"
        (click)="themeService.toggleTheme()"
        [matTooltip]="themeService.isDark() ? 'حالت روشن' : 'حالت تاریک'"
        aria-label="تغییر تم"
      >
        <mat-icon>{{ themeService.isDark() ? 'light_mode' : 'dark_mode' }}</mat-icon>
      </button>

      <div class="auth-card">
        <div class="brand-header">
          <div class="brand-logo">
            <mat-icon>auto_awesome</mat-icon>
          </div>
          <div class="brand-titles">
            <span class="brand-name">بیزورا</span>
            <span class="brand-tagline">One Platform. Smarter Business.</span>
          </div>
        </div>

        <div class="auth-heading">
          <h1>{{ title() }}</h1>
          @if (subtitle()) {
            <p>{{ subtitle() }}</p>
          }
        </div>

        <ng-content />
      </div>
    </div>
  `,
  styles: [`
    .auth-page {
      min-height: 100vh;
      min-height: 100dvh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background-color: var(--bizora-bg-app);
      position: relative;
    }
    .theme-btn {
      position: absolute;
      top: 16px;
      left: 16px;
    }
    .auth-card {
      width: 100%;
      max-width: 440px;
      background-color: var(--bizora-bg-surface);
      border: 1px solid var(--bizora-border-color);
      border-radius: var(--bizora-radius-lg);
      box-shadow: var(--bizora-shadow-md);
      padding: 28px 24px;
    }
    .brand-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 22px;
    }
    .brand-logo {
      width: 42px;
      height: 42px;
      border-radius: 12px;
      background: linear-gradient(135deg, var(--bizora-primary), #7c6ff9);
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .brand-titles {
      display: flex;
      flex-direction: column;
    }
    .brand-name {
      font-size: 1.1rem;
      font-weight: 700;
      color: var(--bizora-text-primary);
    }
    .brand-tagline {
      font-size: 0.72rem;
      color: var(--bizora-text-secondary);
    }
    .auth-heading {
      margin-bottom: 18px;
      h1 { margin: 0 0 4px; font-size: 1.25rem; font-weight: 700; color: var(--bizora-text-primary); }
      p { margin: 0; font-size: 0.84rem; color: var(--bizora-text-secondary); }
    }
  `],
})
export class AuthShellComponent {
  readonly themeService = inject(ThemeService);
  readonly title = input.required<string>();
  readonly subtitle = input<string>('');
}
