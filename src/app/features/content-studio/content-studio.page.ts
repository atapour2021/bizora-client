import { HttpClient } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { environment } from '../../../environments/environment';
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
      subtitle="تولید هوشمند متن تبلیغاتی و تصویر محصول با هوش مصنوعی"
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
          <div class="btn-row">
            <button mat-flat-button color="primary" type="button" (click)="generate()" [disabled]="loading()">
              <mat-icon>auto_awesome</mat-icon>
              تولید متن
            </button>
            <button mat-stroked-button type="button" (click)="generateImage()" [disabled]="imgLoading()">
              <mat-icon>image</mat-icon>
              {{ imgLoading() ? 'در حال ساخت...' : 'تولید تصویر' }}
            </button>
          </div>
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

        @if (generatedImageUrl()) {
          <div class="img-preview">
            <img [src]="generatedImageUrl()" alt="تصویر تولید شده" />
            <a mat-stroked-button [href]="generatedImageUrl()" download="bizora-studio.png">
              <mat-icon>download</mat-icon>
              دانلود تصویر
            </a>
          </div>
        }
      </div>
    </div>

    @if (history().length > 0) {
      <div class="card history-card">
        <h3>تاریخچه تولید محتوا</h3>
        <div class="history-list">
          @for (item of history(); track item.id) {
            <div class="history-item">
              <div>
                <strong>{{ item.title }}</strong>
                <p>{{ item.body }}</p>
              </div>
              <button mat-icon-button color="warn" (click)="deleteHistory(item.id)" aria-label="حذف">
                <mat-icon>delete</mat-icon>
              </button>
            </div>
          }
        </div>
      </div>
    }
  `,
  styles: [`
    .studio-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; @media (max-width: 900px) { grid-template-columns: 1fr; } }
    .card { background: var(--bizora-bg-surface); border: 1px solid var(--bizora-border-color); border-radius: var(--bizora-radius-md); padding: 16px; h3 { margin: 0 0 12px; font-size: 0.95rem; } }
    .form-col { display: flex; flex-direction: column; gap: 10px; }
    .btn-row { display: flex; gap: 8px; flex-wrap: wrap; }
    .result-box { display: flex; flex-direction: column; gap: 10px; p { margin: 0; line-height: 1.7; font-size: 0.88rem; } }
    .hashtags { color: var(--bizora-primary); font-size: 0.82rem; }
    .cta { font-weight: 600; font-size: 0.84rem; }
    .result-actions { display: flex; justify-content: space-between; align-items: center; font-size: 0.78rem; color: var(--bizora-text-secondary); }
    .muted { color: var(--bizora-text-secondary); font-size: 0.85rem; }
    .img-preview { margin-top: 14px; display: flex; flex-direction: column; gap: 8px; img { width: 100%; max-height: 240px; object-fit: cover; border-radius: 10px; } }
    .history-card { margin-top: 16px; }
    .history-list { display: flex; flex-direction: column; gap: 8px; }
    .history-item { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; padding: 10px; border-radius: 8px; background: var(--bizora-bg-subtle); p { margin: 4px 0 0; font-size: 0.8rem; color: var(--bizora-text-secondary); } }
  `],
})
export class ContentStudioPage implements OnInit {
  private readonly snackBar = inject(MatSnackBar);
  private readonly http = inject(HttpClient);
  readonly contentType = signal('پست اینستاگرام');
  readonly topic = signal('هدفون بی‌سیم نویزکنسلینگ');
  readonly tone = signal('حرفه‌ای و صمیمی');
  readonly loading = signal(false);
  readonly imgLoading = signal(false);
  readonly current = signal<GeneratedContentItem | null>(null);
  readonly generatedImageUrl = signal<string>('');
  readonly history = signal<GeneratedContentItem[]>([]);

  ngOnInit(): void {
    this.http.get<GeneratedContentItem[]>(`${environment.apiUrl}/content-studio/history`).subscribe({
      next: (list) => this.history.set(list),
    });
  }

  generate(): void {
    this.loading.set(true);
    this.http
      .post<GeneratedContentItem>(`${environment.apiUrl}/content-studio/generate`, {
        type: this.contentType(),
        topic: this.topic(),
        tone: this.tone(),
      })
      .subscribe({
        next: (res) => {
          this.current.set(res);
          this.history.update((list) => [res, ...list]);
          this.loading.set(false);
        },
        error: () => this.loading.set(false),
      });
  }

  generateImage(): void {
    this.imgLoading.set(true);
    this.http
      .post<{ imageUrl: string }>(`${environment.apiUrl}/content-studio/generate-image`, {
        prompt: `Modern SaaS e-commerce product banner for ${this.topic()}`,
      })
      .subscribe({
        next: (res) => {
          this.generatedImageUrl.set(res.imageUrl);
          this.imgLoading.set(false);
        },
        error: () => this.imgLoading.set(false),
      });
  }

  deleteHistory(id: string): void {
    this.http.delete(`${environment.apiUrl}/content-studio/${id}`).subscribe({
      next: () => this.history.update((list) => list.filter((i) => i.id !== id)),
    });
  }

  copy(text: string): void {
    navigator.clipboard?.writeText(text);
    this.snackBar.open('محتوا کپی شد.', 'بستن', { duration: 2000 });
  }
}
