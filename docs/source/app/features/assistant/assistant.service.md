# AssistantService

[Documentation index](../../../README.md)

- **Kind**: service
- **Source**: [`src/app/features/assistant/assistant.service.ts`](../../../../../src/app/features/assistant/assistant.service.ts) (297 lines)

## Purpose

Chat session store and SSE client. Persists sessions in `localStorage` under `bizora-chat-sessions-v1` (default welcome message), exposes session signals and actions (new, select, delete, clear, regenerate), and streams replies with native `fetch POST /assistant/stream`.

## Notes

- Streaming uses `Authorization: Bearer <accessToken>`, body `{message, history}` where history is the last 8 non-welcome messages, and manual 401 handling: one `AuthService.refresh()` attempt then retry.
- Parses SSE events: `meta` (toolsUsed, pendingAction), `chunk` (delta), `done` (provider). Sets an error bubble on failure or non-OK response.
- Supports AbortController stop; reloads the subscription summary after the stream ends.
- Because it uses native fetch, `loadingInterceptor` and `authInterceptor` do not apply.
- Declares `PendingAssistantAction`, `ChatMessage`, and `ChatSession` interfaces.

## Structure

**Interface `PendingAssistantAction`**

| Field | Type | Optional |
|---|---|---|
| `type` | `'create_draft_quotation' \| 'create_draft_order'` | no |
| `label` | `string` | no |
| `payload` | `{ customerId: string; customerName: string; productId: string; productName: string; quantity: number; unitPrice: number; discountPercent: number; }` | no |

**Interface `ChatMessage`**

| Field | Type | Optional |
|---|---|---|
| `id` | `string` | no |
| `role` | `'user' \| 'assistant'` | no |
| `text` | `string` | no |
| `time` | `string` | no |
| `provider` | `'ai' \| 'rule-based'` | yes |
| `toolsUsed` | `string[]` | yes |
| `pendingAction` | `PendingAssistantAction` | yes |
| `error` | `boolean` | yes |

**Interface `ChatSession`**

| Field | Type | Optional |
|---|---|---|
| `id` | `string` | no |
| `title` | `string` | no |
| `updatedAt` | `string` | no |
| `messages` | `ChatMessage[]` | no |

## Class `AssistantService`

Source line 41 in `src/app/features/assistant/assistant.service.ts` (297 lines in file).

**Decorators**: `@Injectable({ providedIn: 'root' })`

**Injected dependencies** (via `inject()`):

- `authService: inject(AuthService)`
- `subService: inject(SubscriptionService)`

**Fields / properties**

| Name | TypeScript type | Decorators | Initializer / default |
|---|---|---|---|
| `authService` | `` |  | `inject(AuthService)` |
| `subService` | `` |  | `inject(SubscriptionService)` |
| `abortController` | `AbortController \| null` |  | `null` |
| `sessions` | `` |  | `signal<ChatSession[]>(this.loadSessions())` |
| `activeSessionId` | `` |  | `signal<string>(this.sessions()[0]?.id ?? '')` |
| `isStreaming` | `` |  | `signal<boolean>(false)` |
| `activeSession` | `` |  | `computed(() => this.sessions().find((s) => s.id === this.activeSessionId()) ?? this.sessions()[0] )` |

**Methods**

| Method | Signature | Async | Visibility | Decorators | Line |
|---|---|---|---|---|---|
| `newSession` | `(): void` | no | public |  | 61 |
| `selectSession` | `(id: string): void` | no | public |  | 67 |
| `deleteSession` | `(id: string): void` | no | public |  | 71 |
| `clearCurrentSession` | `(): void` | no | public |  | 80 |
| `stopStreaming` | `(): void` | no | public |  | 96 |
| `regenerateLast` | `(): Promise<void>` | yes | public |  | 102 |
| `sendMessageStream` | `(text: string, isRegenerate): Promise<void>` | yes | public |  | 110 |
| `appendMessageText` | `(sessionId: string, msgId: string, delta: string): void` | no | private/protected |  | 238 |
| `patchMessage` | `(sessionId: string, msgId: string, patch: Partial<ChatMessage>): void` | no | private/protected |  | 253 |
| `welcomeMessage` | `(): ChatMessage` | no | private/protected |  | 266 |
| `createDefaultSession` | `(): ChatSession` | no | private/protected |  | 275 |
| `loadSessions` | `(): ChatSession[]` | no | private/protected |  | 284 |

---

_Generated from source for documentation only. If this file and the source disagree, the source is correct._
