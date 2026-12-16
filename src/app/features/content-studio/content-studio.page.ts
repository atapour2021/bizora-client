import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { inject } from '@angular/core';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';

interface GeneratedContentItem {
  id: string;
  type: string;
  title: string;
  body: string;
  hashtags: string;
  cta: string;
}

@Component({
  selector: 'app-content-studio-page',
  standalone: true,
  imports: [FormsModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule, MatSelectModule, PageHeaderComponent],
  template: `
    <app-page-header
      title="استودیوی تولید محتوا"
      subtitle="تولید هوشمند کپشن اینستاگرام، توضیحات محصول و پیام تبلیغاتی"
      [breadcrumb]="['بیزورا', 'هوش تجاری', 'استودیوی تولید محتوا']"
    />

    <div class="studio-grid">
      <div class="card">
        <h3>تنظیمات تولید محتوا</h3>
        <div class="form-col">
          <mat-form-field appearance="outline">
            <mat-label>نوع محتوا</mat-label>
            <mat-select [ngModel]="contentType()" (ngModelChange)="contentType.set($event)">
              <mat-option value="پست اینستاگرام">پست اینستاگرام</mat-option>
              <mat-option value="استوری اینستاگرام">استوری اینستاگرام</mat-option>
              <mat-option value="توضیحات محصول">توضیحات محصول</mat-option>
              <mat-option value="کمپین پیامکی">کمپین پیامکی</mat-option>
            </mat-select>
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>نام محصول / موضوع</mat-label>
            <input matInput [ngModel]="topic()" (ngModelChange)="topic.set($event)" />
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>لحن محتوا</mat-label>
            <mat-select [ngModel]="tone()" (ngModelChange)="tone.set($event)">
              <mat-option value="حرفه‌ای و صمیمی">حرفه‌ای و صمیمی</mat-option>
              <mat-option value="تبلیغاتی و هیجانی">تبلیغاتی و هیجانی</mat-option>
              <mat-option value="رسمی">رسمی</mat-option>
            </mat-select>
          </mat-form-field>
          <button mat-flat-button color="primary" type="button" (click)="generate()">
            <mat-icon>auto_awesome</mat-icon>
            تولید محتوا
          </button>
        </div>
      </div>

      <div class="card">
        <h3>محتوای تولید شده</h3>
        @if (current(); as c) {
          <div class="result-box">
            <strong>{{ c.title }}</strong>
            <p>{{ c.body }}</p>
            <div class="hashtags">{{ c.hashtags }}</div>
            <div class="cta">{{ c.cta }}</div>
            <div class="result-actions">
              <span>تعداد کاراکتر: {{ c.body.length }}</span>
              <button mat-stroked-button type="button" (click)="copy(c.body)">کپی متن</button>
            </div>
          </div>
        } @else {
          <p class="muted">موضوع را وارد کرده و دکمه تولید محتوا را بزنید.</p>
        }
      </div>
    </div>
  `,
  styles: [`
    .studio-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; @media (max-width: 900px) { grid-template-columns: 1fr; } }
    .card { background: var(--bizora-bg-surface); border: 1px solid var(--bizora-border-color); border-radius: var(--bizora-radius-md); padding: 16px; h3 { margin: 0 0 12px; font-size: 0.95rem; } }
    .form-col { display: flex; flex-direction: column; gap: 10px; }
    .result-box { display: flex; flex-direction: column; gap: 10px; p { margin: 0; line-height: 1.7; font-size: 0.88rem; } }
    .hashtags { color: var(--bizora-primary); font-size: 0.82rem; }
    .cta { font-weight: 600; font-size: 0.84rem; }
    .result-actions { display: flex; justify-content: space-between; align-items: center; font-size: 0.78rem; color: var(--bizora-text-secondary); }
    .muted { color: var(--bizora-text-secondary); font-size: 0.85rem; }
  `],
})
export class ContentStudioPage {
  private readonly snackBar = inject(MatSnackBar);
  readonly contentType = signal('پست اینستاگرام');
  readonly topic = signal('هدفون بی‌سیم نویزکنسلینگ');
  readonly tone = signal('حرفه‌ای و صمیمی');
  readonly current = signal<GeneratedContentItem | null>(null);

  generate(): void {
    this.current.set({
      id: `cnt-${Date.now()}`,
      type: this.contentType(),
      title: `${this.contentType()} برای ${this.topic()}`,
      body: `با ${this.topic()} تجربه‌ای بی‌نظیر از کیفیت و آرامش داشته باشید. طراحی مدرن، باتری قدرتمند و گارانتی معتبر، انتخابی هوشمندانه با لحن ${this.tone()}.`,
      hashtags: '#بیزورا #فروش_هوشمند #تکنولوژی #خرید_آنلاین',
      cta: 'همین حالا از طریق لینک بیو سفارش دهید!',
    });
  }

  copy(text: string): void {
    navigator.clipboard?.writeText(text);
    this.snackBar.open('محتوا کپی شد.', 'بستن', { duration: 2000 });
  }
}
