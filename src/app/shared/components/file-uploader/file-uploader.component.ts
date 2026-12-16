import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, inject, input, output, signal, viewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-file-uploader',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, MatProgressSpinnerModule],
  template: `
    <div
      class="uploader-zone"
      [class.dragging]="isDragging()"
      [class.has-preview]="!!value()"
      (dragover)="onDragOver($event)"
      (dragleave)="isDragging.set(false)"
      (drop)="onDrop($event)"
      (click)="openPicker()"
    >
      <input
        #fileInput
        type="file"
        [accept]="accept()"
        class="hidden-input"
        (change)="onFileSelected($event)"
      />

      @if (uploading()) {
        <div class="empty-prompt">
          <mat-spinner diameter="32" />
          <strong>در حال آپلود تصویر...</strong>
        </div>
      } @else if (value()) {
        <div class="preview-wrap" (click)="$event.stopPropagation()">
          <img [src]="value()" alt="پیش‌نمایش تصویر" class="preview-img" />
          <div class="preview-actions">
            <button mat-mini-fab color="primary" type="button" (click)="openPicker()" aria-label="تغییر تصویر">
              <mat-icon>edit</mat-icon>
            </button>
            <button mat-mini-fab color="warn" type="button" (click)="clearImage()" aria-label="حذف تصویر">
              <mat-icon>delete</mat-icon>
            </button>
          </div>
        </div>
      } @else {
        <div class="empty-prompt">
          <div class="upload-icon-circle">
            <mat-icon>cloud_upload</mat-icon>
          </div>
          <strong>{{ label() }}</strong>
          <span>فایل را اینجا بکشید و رها کنید یا برای انتخاب کلیک کنید</span>
          <span class="hint">فرمت‌های مجاز: PNG, JPG, WEBP (حداکثر ۵ مگابایت)</span>
        </div>
      }
    </div>
  `,
  styles: [`
    .uploader-zone {
      border: 2px dashed var(--bizora-border-color);
      border-radius: var(--bizora-radius-md);
      background: var(--bizora-bg-subtle);
      padding: 20px;
      text-align: center;
      cursor: pointer;
      transition: border-color 0.2s ease, background-color 0.2s ease;
      &:hover, &.dragging {
        border-color: var(--bizora-primary);
        background: var(--bizora-primary-soft);
      }
      &.has-preview {
        padding: 12px;
        border-style: solid;
      }
    }
    .hidden-input { display: none; }
    .empty-prompt {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      strong { font-size: 0.9rem; color: var(--bizora-text-primary); }
      span { font-size: 0.78rem; color: var(--bizora-text-secondary); }
      .hint { font-size: 0.72rem; color: var(--bizora-text-muted); }
    }
    .upload-icon-circle {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: var(--bizora-primary-soft);
      color: var(--bizora-primary);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 4px;
    }
    .preview-wrap {
      position: relative;
      display: inline-block;
      max-width: 100%;
    }
    .preview-img {
      max-height: 200px;
      max-width: 100%;
      border-radius: var(--bizora-radius-sm);
      object-fit: cover;
      display: block;
    }
    .preview-actions {
      position: absolute;
      top: 8px;
      left: 8px;
      display: flex;
      gap: 6px;
    }
  `],
})
export class FileUploaderComponent {
  private readonly http = inject(HttpClient);
  private readonly snackBar = inject(MatSnackBar);
  private readonly fileInput = viewChild.required<ElementRef<HTMLInputElement>>('fileInput');

  readonly label = input<string>('آپلود تصویر محصول');
  readonly accept = input<string>('image/*');
  readonly value = input<string>('');
  readonly valueChange = output<string>();

  readonly isDragging = signal(false);
  readonly uploading = signal(false);

  openPicker(): void {
    this.fileInput().nativeElement.click();
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragging.set(true);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragging.set(false);
    const file = event.dataTransfer?.files?.[0];
    if (file) this.uploadFile(file);
  }

  onFileSelected(event: Event): void {
    const inputEl = event.target as HTMLInputElement;
    const file = inputEl.files?.[0];
    if (file) this.uploadFile(file);
    inputEl.value = '';
  }

  clearImage(): void {
    this.valueChange.emit('');
  }

  private uploadFile(file: File): void {
    if (!file.type.startsWith('image/')) {
      this.snackBar.open('لطفاً فقط فایل تصویری انتخاب کنید.', 'بستن', { duration: 2500 });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      this.snackBar.open('حجم تصویر نباید بیشتر از ۵ مگابایت باشد.', 'بستن', { duration: 2500 });
      return;
    }

    const formData = new FormData();
    formData.append('file', file);
    this.uploading.set(true);

    this.http
      .post<{ url: string; filename: string }>(`${environment.apiUrl}/uploads/image`, formData)
      .subscribe({
        next: (res) => {
          this.valueChange.emit(res.url);
          this.uploading.set(false);
          this.snackBar.open('تصویر با موفقیت آپلود شد.', 'بستن', { duration: 2000 });
        },
        error: () => {
          this.uploading.set(false);
        },
      });
  }
}
