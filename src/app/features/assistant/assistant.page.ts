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
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';

interface PendingAssistantAction {
  type: 'create_draft_quotation' | 'create_draft_order';
  label: string;
  payload: {
    customerId: string;
    customerName: string;
    productId: string;
    productName: string;
    quantity: number;
    unitPrice: number;
    discountPercent: number;
  };
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  time: string;
  toolsUsed?: string[];
  pendingAction?: PendingAssistantAction;
}

@Component({
  selector: 'app-assistant-page',
  standalone: true,
  imports: [FormsModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule, PageHeaderComponent],
  template: `
    <app-page-header
      title="دستیار فروش هوشمند"
      subtitle="تحلیل لحظه‌ای فروش، موجودی و مشتریان با ابزارهای متصل به پایگاه داده"
      [breadcrumb]="['بیزورا', 'نمای کلی', 'دستیار فروش هوشمند']"
    >
      <button mat-stroked-button (click)="clearChat()">
        <mat-icon>delete_sweep</mat-icon>
        پاک کردن گفتگو
      </button>
    </app-page-header>

    <div class="chat-shell">
      <div class="prompts-row">
        @for (p of suggestedPrompts; track p) {
          <button mat-stroked-button type="button" class="prompt-chip" (click)="sendPrompt(p)">{{ p }}</button>
        }
      </div>

      <div class="messages-area">
        @for (m of messages(); track m.id) {
          <div class="msg-bubble" [class.user]="m.role === 'user'" [class.ai]="m.role === 'assistant'">
            <div class="msg-text">{{ m.text }}</div>
            @if (m.pendingAction; as act) {
              <div class="action-confirm-box">
                <button mat-flat-button color="primary" type="button" (click)="confirmAction(act)">
                  <mat-icon>check</mat-icon>
                  تایید و {{ act.label }}
                </button>
              </div>
            }
            <div class="msg-meta">
              <span>{{ m.time }}</span>
              @if (m.role === 'assistant') {
                <button mat-icon-button (click)="copyText(m.text)" aria-label="کپی"><mat-icon>content_copy</mat-icon></button>
              }
            </div>
          </div>
        }
        @if (isTyping()) {
          <div class="msg-bubble ai typing">در حال تحلیل و نگارش پاسخ...</div>
        }
      </div>

      <div class="input-bar">
        <mat-form-field appearance="outline" class="msg-input">
          <mat-label>پیام خود را بنویسید...</mat-label>
          <input matInput [ngModel]="draft()" (ngModelChange)="draft.set($event)" (keyup.enter)="send()" />
        </mat-form-field>
        <button mat-flat-button color="primary" type="button" (click)="send()" [disabled]="!draft().trim() || isTyping()">
          <mat-icon>send</mat-icon>
          ارسال
        </button>
      </div>
    </div>
  `,
  styles: [`
    .chat-shell { display: flex; flex-direction: column; gap: 12px; background: var(--bizora-bg-surface); border: 1px solid var(--bizora-border-color); border-radius: var(--bizora-radius-md); padding: 16px; min-height: 520px; }
    .prompts-row { display: flex; flex-wrap: wrap; gap: 8px; }
    .prompt-chip { font-size: 0.78rem; }
    .messages-area { flex: 1; display: flex; flex-direction: column; gap: 10px; overflow-y: auto; padding: 8px 0; }
    .msg-bubble { max-width: 78%; padding: 12px 14px; border-radius: 12px; font-size: 0.88rem; line-height: 1.6;
      &.user { align-self: flex-start; background: var(--bizora-primary); color: #fff; }
      &.ai { align-self: flex-end; background: var(--bizora-bg-subtle); color: var(--bizora-text-primary); }
    }
    .action-confirm-box { margin-top: 10px; }
    .msg-meta { display: flex; align-items: center; justify-content: space-between; font-size: 0.7rem; opacity: 0.75; margin-top: 4px; }
    .input-bar { display: flex; gap: 10px; align-items: center; .msg-input { flex: 1; } }
  `],
})
export class AssistantPage {
  private readonly snackBar = inject(MatSnackBar);
  private readonly http = inject(HttpClient);
  private readonly data = inject(BizoraDataService);

  readonly suggestedPrompts = [
    'فروش این ماه چقدر بوده؟',
    'کدام محصولات موجودی کمی دارند؟',
    'مشتریان برتر من چه کسانی هستند؟',
    'فاکتورهای پرداخت‌نشده را نمایش بده.',
    'یک پیش‌فاکتور برای ۲ محصول ایجاد کن',
  ];

  readonly messages = signal<ChatMessage[]>([
    {
      id: 'm-1',
      role: 'assistant',
      text: 'سلام! من دستیار فروش هوشمند بیزورا هستم. سوال خود را بپرسید یا درخواست ثبت پیش‌فاکتور/سفارش بدهید.',
      time: 'الان',
    },
  ]);

  readonly draft = signal('');
  readonly isTyping = signal(false);

  sendPrompt(text: string): void {
    this.draft.set(text);
    this.send();
  }

  send(): void {
    const text = this.draft().trim();
    if (!text || this.isTyping()) return;
    this.messages.update((list) => [...list, { id: `u-${Date.now()}`, role: 'user', text, time: 'الان' }]);
    this.draft.set('');
    this.isTyping.set(true);

    this.http
      .post<{ reply: string; toolsUsed?: string[]; pendingAction?: PendingAssistantAction }>(
        `${environment.apiUrl}/assistant/chat`,
        { message: text }
      )
      .subscribe({
        next: (res) => {
          this.messages.update((list) => [
            ...list,
            {
              id: `a-${Date.now()}`,
              role: 'assistant',
              text: res.reply,
              time: 'الان',
              toolsUsed: res.toolsUsed,
              pendingAction: res.pendingAction,
            },
          ]);
          this.isTyping.set(false);
        },
        error: () => {
          this.isTyping.set(false);
        },
      });
  }

  confirmAction(action: PendingAssistantAction): void {
    const p = action.payload;
    if (action.type === 'create_draft_quotation') {
      this.data.addQuotation({
        customerId: p.customerId,
        customerName: p.customerName,
        issueDate: 'امروز',
        expiryDate: '۱۰ روز آینده',
        status: 'pending',
        items: [{ productId: p.productId, productName: p.productName, quantity: p.quantity, unitPrice: p.unitPrice, discountPercent: p.discountPercent }],
        taxPercent: 10,
        shippingCost: 0,
        totalAmount: Math.round(p.quantity * p.unitPrice * (1 - p.discountPercent / 100) * 1.1),
      });
      this.snackBar.open('پیش‌فاکتور با تایید شما ثبت شد.', 'بستن', { duration: 2500 });
    } else {
      this.data.addOrder({
        customerId: p.customerId,
        customerName: p.customerName,
        date: 'امروز',
        channel: 'ai_assistant',
        orderStatus: 'pending_confirmation',
        paymentStatus: 'unpaid',
        items: [{ productId: p.productId, productName: p.productName, quantity: p.quantity, unitPrice: p.unitPrice, discount: 0 }],
        discount: 0,
        tax: 0,
        shipping: 0,
        totalAmount: p.quantity * p.unitPrice,
      });
      this.snackBar.open('سفارش با تایید شما ثبت شد.', 'بستن', { duration: 2500 });
    }
  }

  clearChat(): void {
    this.messages.set([
      { id: 'm-1', role: 'assistant', text: 'گفتگو پاک شد. سوال جدید خود را بپرسید.', time: 'الان' },
    ]);
  }

  copyText(text: string): void {
    navigator.clipboard?.writeText(text);
    this.snackBar.open('متن کپی شد.', 'بستن', { duration: 2000 });
  }
}
