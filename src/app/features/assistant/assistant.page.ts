import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { environment } from '../../../environments/environment';
import { BizoraDataService } from '../../core/services/bizora-data.service';
import { LayoutService } from '../../core/services/layout.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { SimpleMarkdownPipe } from '../../shared/pipes/simple-markdown.pipe';
import { AssistantService, PendingAssistantAction } from './assistant.service';

@Component({
  selector: 'app-assistant-page',
  standalone: true,
  imports: [
    FormsModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    PageHeaderComponent,
    SimpleMarkdownPipe,
  ],
  template: `
    <app-page-header
      title="دستیار فروش هوشمند"
      subtitle="پاسخ‌گویی جریانی (Streaming) متصل به داده‌های واقعی کسب‌وکار"
      [breadcrumb]="['بیزورا', 'نمای کلی', 'دستیار فروش هوشمند']"
    >
      @if (layoutService.isMobile()) {
        <button mat-stroked-button type="button" (click)="showSessions.set(!showSessions())">
          <mat-icon>history</mat-icon>
          گفتگوها ({{ assistant.sessions().length }})
        </button>
      }
      <button mat-stroked-button type="button" (click)="assistant.newSession()">
        <mat-icon>add_comment</mat-icon>
        گفتگوی جدید
      </button>
      <button mat-stroked-button type="button" (click)="assistant.clearCurrentSession()">
        <mat-icon>delete_sweep</mat-icon>
        پاک کردن
      </button>
    </app-page-header>

    <div class="assistant-layout">
      @if (!layoutService.isMobile() || showSessions()) {
        <aside class="sessions-panel">
          <div class="sessions-head">تاریخچه گفتگوها</div>
          <div class="sessions-list">
            @for (s of assistant.sessions(); track s.id) {
              <div
                class="session-item"
                [class.active]="s.id === assistant.activeSession()?.id"
                (click)="selectSession(s.id)"
              >
                <div class="session-info">
                  <strong>{{ s.title }}</strong>
                  <span>{{ s.updatedAt }}</span>
                </div>
                <button
                  mat-icon-button
                  type="button"
                  (click)="$event.stopPropagation(); assistant.deleteSession(s.id)"
                  aria-label="حذف گفتگو"
                >
                  <mat-icon>close</mat-icon>
                </button>
              </div>
            }
          </div>
        </aside>
      }

      <div class="chat-shell">
        <div class="prompts-row">
          @for (p of suggestedPrompts; track p) {
            <button mat-stroked-button type="button" class="prompt-chip" (click)="sendPrompt(p)">{{ p }}</button>
          }
        </div>

        <div class="messages-area">
          @for (m of assistant.activeSession()?.messages ?? []; track m.id) {
            <div class="msg-bubble" [class.user]="m.role === 'user'" [class.ai]="m.role === 'assistant'" [class.error]="m.error">
              <div class="msg-text" [innerHTML]="m.text | simpleMarkdown"></div>
              @if (m.toolsUsed?.length) {
                <div class="tools-row">
                  @for (t of m.toolsUsed; track t) {
                    <span class="tool-badge">{{ t }}</span>
                  }
                </div>
              }
              @if (m.pendingAction; as act) {
                <div class="action-confirm-box">
                  <button
                    mat-flat-button
                    color="primary"
                    type="button"
                    [disabled]="confirming()"
                    (click)="confirmAction(act, m)"
                  >
                    <mat-icon>check</mat-icon>
                    تایید و {{ act.label }}
                  </button>
                </div>
              }
              <div class="msg-meta">
                <span>{{ m.time }}</span>
                @if (m.role === 'assistant' && m.text) {
                  <div class="msg-actions">
                    <button mat-icon-button (click)="copyText(m.text)" aria-label="کپی"><mat-icon>content_copy</mat-icon></button>
                    <button mat-icon-button (click)="assistant.regenerateLast()" aria-label="تولید مجدد"><mat-icon>refresh</mat-icon></button>
                  </div>
                }
              </div>
            </div>
          }
          @if (assistant.isStreaming()) {
            <div class="streaming-bar">
              <span>در حال دریافت پاسخ جریانی...</span>
              <button mat-stroked-button color="warn" type="button" (click)="assistant.stopStreaming()">توقف</button>
            </div>
          }
        </div>

        <div class="input-bar">
          <mat-form-field appearance="outline" class="msg-input">
            <mat-label>پیام خود را بنویسید...</mat-label>
            <input matInput [ngModel]="draft()" (ngModelChange)="draft.set($event)" (keyup.enter)="send()" />
          </mat-form-field>
          <button
            mat-flat-button
            color="primary"
            type="button"
            (click)="send()"
            [disabled]="!draft().trim() || assistant.isStreaming()"
          >
            <mat-icon>send</mat-icon>
            ارسال
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .assistant-layout { display: grid; grid-template-columns: 240px 1fr; gap: 14px; @media (max-width: 767.98px) { grid-template-columns: 1fr; } }
    .sessions-panel { background: var(--bizora-bg-surface); border: 1px solid var(--bizora-border-color); border-radius: var(--bizora-radius-md); padding: 12px; display: flex; flex-direction: column; gap: 8px; max-height: 560px; }
    .sessions-head { font-size: 0.84rem; font-weight: 700; color: var(--bizora-text-secondary); padding: 4px; }
    .sessions-list { display: flex; flex-direction: column; gap: 6px; overflow-y: auto; }
    .session-item { display: flex; align-items: center; justify-content: space-between; padding: 8px 10px; border-radius: var(--bizora-radius-sm); cursor: pointer; background: var(--bizora-bg-subtle); &.active { background: var(--bizora-primary-soft); color: var(--bizora-primary); } }
    .session-info { min-width: 0; strong { display: block; font-size: 0.82rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } span { font-size: 0.7rem; opacity: 0.75; } }
    .chat-shell { display: flex; flex-direction: column; gap: 12px; background: var(--bizora-bg-surface); border: 1px solid var(--bizora-border-color); border-radius: var(--bizora-radius-md); padding: 16px; min-height: 540px; }
    .prompts-row { display: flex; flex-wrap: wrap; gap: 8px; }
    .prompt-chip { font-size: 0.78rem; }
    .messages-area { flex: 1; display: flex; flex-direction: column; gap: 10px; overflow-y: auto; padding: 8px 0; }
    .msg-bubble { max-width: 82%; padding: 12px 14px; border-radius: 12px; font-size: 0.88rem; line-height: 1.65;
      &.user { align-self: flex-start; background: var(--bizora-primary); color: #fff; }
      &.ai { align-self: flex-end; background: var(--bizora-bg-subtle); color: var(--bizora-text-primary); }
      &.error { border: 1px solid #ef4444; }
    }
    .tools-row { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 8px; }
    .tool-badge { font-size: 0.68rem; padding: 2px 8px; border-radius: 999px; background: var(--bizora-primary-soft); color: var(--bizora-primary); }
    .action-confirm-box { margin-top: 10px; }
    .msg-meta { display: flex; align-items: center; justify-content: space-between; font-size: 0.7rem; opacity: 0.75; margin-top: 4px; }
    .msg-actions { display: flex; gap: 2px; }
    .streaming-bar { display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; border-radius: 8px; background: var(--bizora-primary-soft); color: var(--bizora-primary); font-size: 0.8rem; }
    .input-bar { display: flex; gap: 10px; align-items: center; .msg-input { flex: 1; } }
  `],
})
export class AssistantPage {
  readonly assistant = inject(AssistantService);
  readonly layoutService = inject(LayoutService);
  private readonly http = inject(HttpClient);
  private readonly snackBar = inject(MatSnackBar);
  private readonly data = inject(BizoraDataService);

  readonly draft = signal('');
  readonly showSessions = signal(false);
  readonly confirming = signal(false);

  readonly suggestedPrompts = [
    'فروش این ماه چقدر بوده؟',
    'کدام محصولات موجودی کمی دارند؟',
    'مشتریان برتر من چه کسانی هستند؟',
    'فاکتورهای پرداخت‌نشده را نمایش بده.',
    'یک پیش‌فاکتور برای ۲ محصول ایجاد کن',
  ];

  selectSession(id: string): void {
    this.assistant.selectSession(id);
    this.showSessions.set(false);
  }

  sendPrompt(text: string): void {
    this.draft.set(text);
    void this.send();
  }

  async send(): Promise<void> {
    const text = this.draft().trim();
    if (!text) return;
    this.draft.set('');
    await this.assistant.sendMessageStream(text);
  }

  confirmAction(action: PendingAssistantAction, message: { pendingAction?: PendingAssistantAction }): void {
    if (this.confirming()) return;
    this.confirming.set(true);
    const p = action.payload;
    const req$ =
      action.type === 'create_draft_quotation'
        ? this.http.post(`${environment.apiUrl}/quotations`, {
            customerId: p.customerId,
            customerName: p.customerName,
            items: [
              {
                productId: p.productId,
                productName: p.productName,
                quantity: p.quantity,
                unitPrice: p.unitPrice,
                discountPercent: p.discountPercent,
              },
            ],
            taxPercent: 10,
            shippingCost: 0,
          })
        : this.http.post(`${environment.apiUrl}/orders`, {
            customerId: p.customerId,
            customerName: p.customerName,
            channel: 'ai_assistant',
            items: [
              {
                productId: p.productId,
                productName: p.productName,
                quantity: p.quantity,
                unitPrice: p.unitPrice,
                discount: 0,
              },
            ],
            discount: 0,
            taxPercent: 10,
            shipping: 0,
          });

    req$.subscribe({
      next: () => {
        message.pendingAction = undefined;
        this.confirming.set(false);
        this.data.refreshAll();
        this.snackBar.open(
          action.type === 'create_draft_quotation'
            ? 'پیش‌فاکتور با تایید شما ثبت شد.'
            : 'سفارش با تایید شما ثبت شد.',
          'بستن',
          { duration: 2500 },
        );
      },
      error: () => {
        this.confirming.set(false);
      },
    });
  }

  copyText(text: string): void {
    navigator.clipboard?.writeText(text);
    this.snackBar.open('متن کپی شد.', 'بستن', { duration: 2000 });
  }
}
