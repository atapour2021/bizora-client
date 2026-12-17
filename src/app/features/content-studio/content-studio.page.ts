import { HttpClient } from '@angular/common/http';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { environment } from '../../../environments/environment';
import { Product } from '../../core/models/business.model';
import { BizoraDataService } from '../../core/services/bizora-data.service';
import { ActionSpinnerComponent } from '../../shared/components/action-spinner/action-spinner.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { TomanPipe } from '../../shared/pipes/toman.pipe';

type ContentMode = 'text' | 'image' | 'video' | 'text_image';

interface GeneratedContentItem {
  id: string;
  type: string;
  title: string;
  body: string;
  hashtags: string;
  cta: string;
}

interface BundleResponse {
  record?: GeneratedContentItem;
  imageUrl?: string;
  videoUrl?: string;
  videoStoryboard?: string;
}

@Component({
  selector: 'app-content-studio-page',
  standalone: true,
  imports: [
    FormsModule,
    MatButtonModule,
    MatButtonToggleModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressBarModule,
    MatSelectModule,
    ActionSpinnerComponent,
    PageHeaderComponent,
    TomanPipe,
  ],
  template: `
    <app-page-header
      title="استودیوی تولید محتوا"
      subtitle="تولید هوشمند متن، تصویر، ویدیو و محتوای ترکیبی بر اساس اطلاعات محصول"
      [breadcrumb]="['بیزورا', 'هوش تجاری', 'استودیوی تولید محتوا']"
    />

    <div class="studio-grid">
      <div class="card">
        <h3>تنظیمات تولید محتوا</h3>
        <div class="form-col">
          <mat-button-toggle-group [value]="mode()" (change)="mode.set($event.value)" class="mode-toggle">
            <mat-button-toggle value="text">متن</mat-button-toggle>
            <mat-button-toggle value="image">تصویر</mat-button-toggle>
            <mat-button-toggle value="video">ویدیو</mat-button-toggle>
            <mat-button-toggle value="text_image">متن + تصویر</mat-button-toggle>
          </mat-button-toggle-group>

          <mat-form-field appearance="outline">
            <mat-label>جستجو و انتخاب محصول</mat-label>
            <mat-select [ngModel]="selectedProductId()" (ngModelChange)="onProductSelect($event)">
              <div class="select-search-box" (click)="$event.stopPropagation()">
                <input
                  type="text"
                  class="select-search-input"
                  placeholder="جستجوی نام یا کد محصول..."
                  [ngModel]="productSearch()"
                  (ngModelChange)="productSearch.set($event)"
                  (keydown)="$event.stopPropagation()"
                />
              </div>
              @for (p of filteredProducts(); track p.id) {
                <mat-option [value]="p.id">{{ p.name }} ({{ p.sku }})</mat-option>
              }
            </mat-select>
          </mat-form-field>

          @if (selectedProduct(); as prod) {
            <div class="selected-product-card">
              <img [src]="prod.imageUrl || 'assets/icon/favicon.png'" (error)="onImgError($event)" alt="" class="sp-thumb" />
              <div class="sp-info">
                <strong>{{ prod.name }}</strong>
                <span>{{ prod.category }} • {{ prod.sellingPrice | toman }}</span>
              </div>
            </div>
          }

          <mat-form-field appearance="outline">
            <mat-label>موضوع</mat-label>
            <input matInput [ngModel]="topic()" (ngModelChange)="topic.set($event)" />
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>توضیحات</mat-label>
            <textarea matInput rows="2" [ngModel]="description()" (ngModelChange)="description.set($event)"></textarea>
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>هدف بازاریابی</mat-label>
            <input matInput [ngModel]="campaignGoal()" (ngModelChange)="campaignGoal.set($event)" placeholder="مثلاً: افزایش فروش، معرفی محصول جدید" />
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>پلتفرم هدف</mat-label>
            <mat-select [ngModel]="platform()" (ngModelChange)="platform.set($event)">
              <mat-option value="اینستاگرام">اینستاگرام</mat-option>
              <mat-option value="وب‌سایت">وب‌سایت</mat-option>
              <mat-option value="تلگرام">تلگرام</mat-option>
              <mat-option value="لینکدین">لینکدین</mat-option>
              <mat-option value="پیامک">پیامک</mat-option>
            </mat-select>
          </mat-form-field>

          <button mat-flat-button color="primary" type="button" (click)="generate()" [disabled]="loading()">
            <app-action-spinner [active]="loading()" />
            <mat-icon>auto_awesome</mat-icon>
            {{ loading() ? 'در حال تولید...' : 'تولید محتوای هوشمند' }}
          </button>

          @if (loading()) {
            <mat-progress-bar mode="indeterminate" />
          }
        </div>
      </div>

      <div class="card">
        <h3>پیش‌نمایش و ویرایش محتوا</h3>
        @if (current(); as c) {
          <div class="result-box">
            <strong>{{ c.title }}</strong>
            @if (isEditing()) {
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>ویرایش متن</mat-label>
                <textarea matInput rows="5" [ngModel]="editedBody()" (ngModelChange)="editedBody.set($event)"></textarea>
              </mat-form-field>
            } @else {
              <p>{{ c.body }}</p>
            }
            <div class="hashtags">{{ c.hashtags }}</div>
            <div class="cta">{{ c.cta }}</div>
            <div class="result-actions">
              <span>کاراکتر: {{ c.body.length }}</span>
              <div class="action-btns">
                <button mat-stroked-button type="button" (click)="toggleEdit()">{{ isEditing() ? 'ذخیره' : 'ویرایش' }}</button>
                <button mat-stroked-button type="button" (click)="generate()" [disabled]="loading()">تولید مجدد</button>
                <button mat-stroked-button type="button" (click)="copy(c.body)">کپی</button>
                <button mat-stroked-button type="button" (click)="downloadText(c)">دانلود</button>
              </div>
            </div>
          </div>
        }

        @if (generatedImageUrl()) {
          <div class="img-preview">
            <img [src]="generatedImageUrl()" alt="تصویر تولید شده" />
            <div class="action-btns">
              <button mat-stroked-button type="button" (click)="generate()" [disabled]="loading()">تولید مجدد</button>
              <a mat-stroked-button [href]="generatedImageUrl()" download="bizora-studio.png">دانلود تصویر</a>
              @if (selectedProductId()) {
                <button mat-flat-button color="primary" type="button" (click)="applyAsProductImage()">تنظیم برای محصول</button>
              }
            </div>
          </div>
        }

        @if (generatedVideoUrl() || videoStoryboard()) {
          <div class="video-box">
            @if (generatedVideoUrl()) {
              <video [src]="generatedVideoUrl()" controls class="video-player"></video>
              <a mat-stroked-button [href]="generatedVideoUrl()" download="bizora-video.mp4">دانلود ویدیو</a>
            }
            @if (videoStoryboard()) {
              <div class="storyboard">
                <strong>سناریوی ویدیوی تبلیغاتی:</strong>
                <p>{{ videoStoryboard() }}</p>
              </div>
            }
          </div>
        }

        @if (!current() && !generatedImageUrl() && !videoStoryboard() && !generatedVideoUrl()) {
          <p class="muted">نوع محتوا را انتخاب کرده و دکمه تولید محتوای هوشمند را بزنید.</p>
        }
      </div>
    </div>

    @if (history().length > 0) {
      <div class="card history-card">
        <h3>تاریخچه تولید محتوا</h3>
        <div class="history-list">
          @for (item of history(); track item.id) {
            <div class="history-item">
              <div><strong>{{ item.title }}</strong><p>{{ item.body }}</p></div>
              <button mat-icon-button color="warn" (click)="deleteHistory(item.id)" aria-label="حذف"><mat-icon>delete</mat-icon></button>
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
    .mode-toggle { width: 100%; display: grid; grid-template-columns: repeat(4, 1fr); }
    .select-search-box { padding: 8px; border-bottom: 1px solid var(--bizora-border-subtle); position: sticky; top: 0; background: var(--bizora-bg-surface); z-index: 2; }
    .select-search-input { width: 100%; padding: 6px 10px; border: 1px solid var(--bizora-border-color); border-radius: 6px; background: var(--bizora-bg-subtle); color: var(--bizora-text-primary); font-family: inherit; font-size: 0.82rem; outline: none; }
    .selected-product-card { display: flex; gap: 10px; align-items: center; padding: 10px; border-radius: var(--bizora-radius-sm); background: var(--bizora-bg-subtle); }
    .sp-thumb { width: 44px; height: 44px; border-radius: 8px; object-fit: cover; flex-shrink: 0; }
    .sp-info { min-width: 0; strong { display: block; font-size: 0.85rem; } span { font-size: 0.76rem; color: var(--bizora-primary); } }
    .action-btns { display: flex; gap: 8px; flex-wrap: wrap; }
    .full-width { width: 100%; }
    .result-box { display: flex; flex-direction: column; gap: 10px; p { margin: 0; line-height: 1.7; font-size: 0.88rem; white-space: pre-line; } }
    .hashtags { color: var(--bizora-primary); font-size: 0.82rem; }
    .cta { font-weight: 600; font-size: 0.84rem; }
    .result-actions { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; font-size: 0.78rem; color: var(--bizora-text-secondary); }
    .muted { color: var(--bizora-text-secondary); font-size: 0.85rem; }
    .img-preview, .video-box { margin-top: 14px; display: flex; flex-direction: column; gap: 8px; img, .video-player { width: 100%; max-height: 260px; object-fit: cover; border-radius: 10px; } }
    .storyboard { padding: 12px; border-radius: 8px; background: var(--bizora-bg-subtle); p { margin: 6px 0 0; white-space: pre-line; font-size: 0.84rem; line-height: 1.7; } }
    .history-card { margin-top: 16px; }
    .history-list { display: flex; flex-direction: column; gap: 8px; }
    .history-item { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; padding: 10px; border-radius: 8px; background: var(--bizora-bg-subtle); p { margin: 4px 0 0; font-size: 0.8rem; color: var(--bizora-text-secondary); } }
  `],
})
export class ContentStudioPage implements OnInit {
  private readonly snackBar = inject(MatSnackBar);
  private readonly http = inject(HttpClient);
  readonly data = inject(BizoraDataService);

  readonly mode = signal<ContentMode>('text_image');
  readonly productSearch = signal('');
  readonly selectedProductId = signal('');
  readonly selectedProduct = signal<Product | null>(null);
  readonly topic = signal('');
  readonly description = signal('');
  readonly campaignGoal = signal('افزایش فروش');
  readonly platform = signal('اینستاگرام');

  readonly loading = signal(false);
  readonly isEditing = signal(false);
  readonly editedBody = signal('');
  readonly current = signal<GeneratedContentItem | null>(null);
  readonly generatedImageUrl = signal<string>('');
  readonly generatedVideoUrl = signal<string>('');
  readonly videoStoryboard = signal<string>('');
  readonly history = signal<GeneratedContentItem[]>([]);

  readonly filteredProducts = computed(() => {
    const q = this.productSearch().trim().toLowerCase();
    return this.data.products().filter(
      (p) => !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)
    );
  });

  ngOnInit(): void {
    this.http.get<GeneratedContentItem[]>(`${environment.apiUrl}/content-studio/history`).subscribe({
      next: (list) => this.history.set(list),
    });
    const first = this.data.products()[0];
    if (first) this.onProductSelect(first.id);
  }

  onProductSelect(productId: string): void {
    this.selectedProductId.set(productId);
    this.http.get<Product>(`${environment.apiUrl}/products/${productId}`).subscribe({
      next: (prod) => {
        this.selectedProduct.set(prod);
        if (!this.topic()) this.topic.set(prod.name);
        if (!this.description()) this.description.set(prod.description || '');
      },
      error: () => {
        const local = this.data.products().find((p) => p.id === productId) ?? null;
        this.selectedProduct.set(local);
      },
    });
  }

  generate(): void {
    this.loading.set(true);
    this.isEditing.set(false);
    this.http
      .post<BundleResponse>(`${environment.apiUrl}/content-studio/generate-bundle`, {
        mode: this.mode(),
        productId: this.selectedProductId() || undefined,
        topic: this.topic() || undefined,
        description: this.description() || undefined,
        campaignGoal: this.campaignGoal() || undefined,
        platform: this.platform(),
      })
      .subscribe({
        next: (res) => {
          this.current.set(res.record ?? null);
          this.generatedImageUrl.set(res.imageUrl ?? '');
          this.generatedVideoUrl.set(res.videoUrl ?? '');
          this.videoStoryboard.set(res.videoStoryboard ?? '');
          if (res.record) {
            this.history.update((list) => [res.record!, ...list]);
          }
          this.loading.set(false);
        },
        error: () => this.loading.set(false),
      });
  }

  toggleEdit(): void {
    const c = this.current();
    if (!c) return;
    if (this.isEditing()) {
      this.current.set({ ...c, body: this.editedBody() });
      this.isEditing.set(false);
    } else {
      this.editedBody.set(c.body);
      this.isEditing.set(true);
    }
  }

  applyAsProductImage(): void {
    const id = this.selectedProductId();
    const imgUrl = this.generatedImageUrl();
    if (!id || !imgUrl) return;
    this.data.updateProduct(id, { imageUrl: imgUrl });
    const currentProd = this.selectedProduct();
    if (currentProd) this.selectedProduct.set({ ...currentProd, imageUrl: imgUrl });
    this.snackBar.open('تصویر جدید برای محصول ثبت شد.', 'بستن', { duration: 2500 });
  }

  downloadText(c: GeneratedContentItem): void {
    const content = `${c.title}\n\n${c.body}\n\n${c.hashtags}\n${c.cta}`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bizora-content.txt';
    a.click();
    URL.revokeObjectURL(url);
  }

  deleteHistory(id: string): void {
    this.http.delete(`${environment.apiUrl}/content-studio/${id}`).subscribe({
      next: () => this.history.update((list) => list.filter((i) => i.id !== id)),
    });
  }

  onImgError(event: Event): void {
    (event.target as HTMLImageElement).src = 'assets/icon/favicon.png';
  }

  copy(text: string): void {
    navigator.clipboard?.writeText(text);
    this.snackBar.open('محتوا کپی شد.', 'بستن', { duration: 2000 });
  }
}
