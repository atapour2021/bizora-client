# AssistantPage

[Documentation index](../../../README.md)

- **Kind**: page
- **Source**: [`src/app/features/assistant/assistant.page.ts`](../../../../../src/app/features/assistant/assistant.page.ts) (273 lines)

## Purpose

Route `/assistant`. Streaming Persian chat UI with a sessions panel (desktop always visible, mobile toggle), hardcoded suggested prompts (5), message list with markdown rendering, tool badges, copy/regenerate actions, a chat input, and confirm buttons for pending actions.

## Notes

- Sends through `AssistantService.sendMessageStream` (SSE `POST /assistant/stream`).
- `confirmAction` posts to `POST /quotations` for `create_draft_quotation` (single item, taxPercent 10, shippingCost 0) or `POST /orders` for `create_draft_order` (channel `ai_assistant`, taxPercent 10), then clears the pending action, calls `refreshAll()`, and shows a snackbar.
- The order confirmation payload matches `CreateOrderDto` but the backend currently fails on the order timeline bug (P0). The quotation confirmation succeeds but the quotation is saved without `orgId` (P0).
- The suggested prompts are hardcoded here; `GET /assistant/suggestions` is not used.
- Uses `SimpleMarkdownPipe`; streaming stop uses the service AbortController; single-flight `confirming` signal prevents double confirm.

## Structure

## Class `AssistantPage`

Source line 16 in `src/app/features/assistant/assistant.page.ts` (273 lines in file).

**Decorators**: 

**Component metadata**

| Property | Value |
|---|---|
| selector | `app-assistant-page` |
| standalone | `true` |
| imports | `[ FormsModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule, PageHeaderComponent, SimpleMarkdownPipe, ]` |
| template | inline (121 lines) |

- **UI tags used**: `mat-icon`, `mat-form-field`, `mat-label`
- **Control flow syntax**: `@if`, `@for`
- **Event bindings**: `(click)="showSessions.set(!showSessions())"`, `(click)="assistant.newSession()"`, `(click)="assistant.clearCurrentSession()"`, `(click)="selectSession(s.id)"`, `(click)="$event.stopPropagation(); assistant.deleteSession(s.id)"`, `(click)="sendPrompt(p)"`, `(click)="confirmAction(act, m)"`, `(click)="copyText(m.text)"`, `(click)="assistant.regenerateLast()"`, `(click)="assistant.stopStreaming()"`, `(click)="send()"`

**Injected dependencies** (via `inject()`):

- `assistant: inject(AssistantService)`
- `layoutService: inject(LayoutService)`
- `http: inject(HttpClient)`
- `snackBar: inject(MatSnackBar)`
- `data: inject(BizoraDataService)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `assistant` | `` |  | `inject(AssistantService)` |
| `layoutService` | `` |  | `inject(LayoutService)` |
| `http` | `` |  | `inject(HttpClient)` |
| `snackBar` | `` |  | `inject(MatSnackBar)` |
| `data` | `` |  | `inject(BizoraDataService)` |
| `draft` | `` |  | `signal('')` |
| `showSessions` | `` |  | `signal(false)` |
| `confirming` | `` |  | `signal(false)` |
| `suggestedPrompts` | `` |  | `[ 'فروش این ماه چقدر بوده؟', 'کدام محصولات موجودی کمی دارند؟', 'مشتریان برتر من چه کسانی هستند؟', 'فاکتورهای پرداخت‌نشده را نمایش بده.', 'یک پیش‌فاکتور برای ۲ محصول ایجاد کن', ]` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `selectSession` | `(id: string): void` | no | public |  | 193 |
| `sendPrompt` | `(text: string): void` | no | public |  | 198 |
| `send` | `(): Promise<void>` | yes | public |  | 203 |
| `confirmAction` | `(action: PendingAssistantAction, message: { pendingAction?: PendingAssistantAction }): void` | no | public |  | 210 |
| `copyText` | `(text: string): void` | no | public |  | 268 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
