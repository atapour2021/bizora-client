import { Component, computed, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RouterLink } from '@angular/router';
import { BizoraDataService } from '../../core/services/bizora-data.service';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { TomanPipe } from '../../shared/pipes/toman.pipe';

@Component({
  selector: 'app-customer-detail-page',
  standalone: true,
  imports: [FormsModule, RouterLink, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule, PageHeaderComponent, EmptyStateComponent, TomanPipe],
  template: `
    @if (customer(); as c) {
      <app-page-header [title]="c.name" [subtitle]="c.phone + ' • ' + c.email" [breadcrumb]="['بیزورا', 'مشتریان', c.name]">
        <a mat-stroked-button routerLink="/customers">بازگشت</a>
        <a mat-stroked-button routerLink="/orders/new">ثبت سفارش</a>
        <a mat-flat-button color="primary" [routerLink]="['/customers', c.id, 'edit']">ویرایش</a>
      </app-page-header>

      <div class="detail-grid">
        <div class="card">
          <h3>اطلاعات تماس و آمار</h3>
          <p><strong>شرکت:</strong> {{ c.company || '-' }}</p>
          <p><strong>آدرس:</strong> {{ c.address || '-' }}</p>
          <p><strong>مجموع خرید:</strong> {{ c.totalPurchases | toman }}</p>
          <p><strong>تعداد سفارش:</strong> {{ c.ordersCount }}</p>
          <p><strong>تاریخ عضویت:</strong> {{ c.registrationDate }}</p>
        </div>

        <div class="card">
          <h3>یادداشت‌ها و بینش هوشمند</h3>
          <div class="ai-tip">پیشنهاد AI: ارسال کد تخفیف وفاداری برای افزایش تکرار خرید.</div>
          <div class="note-form">
            <mat-form-field appearance="outline" class="full">
              <mat-label>یادداشت جدید</mat-label>
              <input matInput [ngModel]="newNote()" (ngModelChange)="newNote.set($event)" />
            </mat-form-field>
            <button mat-flat-button color="primary" type="button" (click)="addNote(c.id)">افزودن</button>
          </div>
          @for (n of c.notes; track $index) {
            <div class="note-item">{{ n }}</div>
          }
        </div>
      </div>
    } @else {
      <app-empty-state title="مشتری یافت نشد" icon="person_off" />
    }
  `,
  styles: [`
    .detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; @media (max-width: 900px) { grid-template-columns: 1fr; } }
    .card { background: var(--bizora-bg-surface); border: 1px solid var(--bizora-border-color); border-radius: var(--bizora-radius-md); padding: 16px; h3 { margin: 0 0 12px; font-size: 0.95rem; } }
    .ai-tip { padding: 10px; border-radius: var(--bizora-radius-sm); background: var(--bizora-primary-soft); color: var(--bizora-primary); font-size: 0.82rem; margin-bottom: 12px; }
    .note-form { display: flex; gap: 8px; align-items: center; .full { flex: 1; } }
    .note-item { padding: 8px 10px; border-radius: var(--bizora-radius-sm); background: var(--bizora-bg-subtle); margin-top: 8px; font-size: 0.84rem; }
  `],
})
export class CustomerDetailPage {
  private readonly data = inject(BizoraDataService);
  private readonly snackBar = inject(MatSnackBar);
  readonly id = input.required<string>();
  readonly newNote = signal('');
  readonly customer = computed(() => this.data.customers().find((c) => c.id === this.id()));

  addNote(id: string): void {
    const text = this.newNote().trim();
    if (!text) return;
    this.data.addCustomerNote(id, text);
    this.newNote.set('');
    this.snackBar.open('یادداشت ثبت شد.', 'بستن', { duration: 2000 });
  }
}
