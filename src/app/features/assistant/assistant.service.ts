import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthService } from '../../core/services/auth.service';
import { SubscriptionService } from '../../core/services/subscription.service';

export interface PendingAssistantAction {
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

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  time: string;
  provider?: 'ai' | 'rule-based';
  toolsUsed?: string[];
  pendingAction?: PendingAssistantAction;
  error?: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  updatedAt: string;
  messages: ChatMessage[];
}

const SESSIONS_KEY = 'bizora-chat-sessions-v1';

@Injectable({ providedIn: 'root' })
export class AssistantService {
  private readonly authService = inject(AuthService);
  private readonly subService = inject(SubscriptionService);
  private abortController: AbortController | null = null;

  readonly sessions = signal<ChatSession[]>(this.loadSessions());
  readonly activeSessionId = signal<string>(this.sessions()[0]?.id ?? '');
  readonly isStreaming = signal<boolean>(false);

  readonly activeSession = computed(() =>
    this.sessions().find((s) => s.id === this.activeSessionId()) ?? this.sessions()[0]
  );

  constructor() {
    effect(() => {
      localStorage.setItem(SESSIONS_KEY, JSON.stringify(this.sessions()));
    });
  }

  newSession(): void {
    const session = this.createDefaultSession();
    this.sessions.update((list) => [session, ...list]);
    this.activeSessionId.set(session.id);
  }

  selectSession(id: string): void {
    this.activeSessionId.set(id);
  }

  deleteSession(id: string): void {
    this.sessions.update((list) => list.filter((s) => s.id !== id));
    if (this.sessions().length === 0) {
      this.newSession();
    } else if (this.activeSessionId() === id) {
      this.activeSessionId.set(this.sessions()[0].id);
    }
  }

  clearCurrentSession(): void {
    const id = this.activeSession()?.id;
    if (!id) return;
    this.sessions.update((list) =>
      list.map((s) =>
        s.id === id
          ? {
              ...s,
              title: 'گفتگوی جدید',
              messages: [this.welcomeMessage()],
            }
          : s
      )
    );
  }

  stopStreaming(): void {
    this.abortController?.abort();
    this.abortController = null;
    this.isStreaming.set(false);
  }

  async regenerateLast(): Promise<void> {
    const session = this.activeSession();
    if (!session || this.isStreaming()) return;
    const lastUser = [...session.messages].reverse().find((m) => m.role === 'user');
    if (!lastUser) return;
    await this.sendMessageStream(lastUser.text, true);
  }

  async sendMessageStream(text: string, isRegenerate = false): Promise<void> {
    const trimmed = text.trim();
    if (!trimmed || this.isStreaming()) return;

    const session = this.activeSession();
    if (!session) return;

    const historyPayload = session.messages
      .filter((m) => m.id !== 'welcome')
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.text }));

    const assistantId = `a-${Date.now()}`;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      time: 'الان',
    };
    const assistantMsg: ChatMessage = {
      id: assistantId,
      role: 'assistant',
      text: '',
      time: 'الان',
    };

    this.sessions.update((list) =>
      list.map((s) => {
        if (s.id !== session.id) return s;
        const baseMessages = isRegenerate ? s.messages : [...s.messages, userMsg];
        return {
          ...s,
          title: s.title === 'گفتگوی جدید' ? trimmed.slice(0, 28) : s.title,
          updatedAt: 'هم‌اکنون',
          messages: [...baseMessages, assistantMsg],
        };
      })
    );

    this.isStreaming.set(true);
    this.abortController = new AbortController();

    try {
      let token = this.authService.getAccessToken();
      let response = await fetch(`${environment.apiUrl}/assistant/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ message: trimmed, history: historyPayload }),
        signal: this.abortController.signal,
      });

      if (response.status === 401 && this.authService.getRefreshToken()) {
        const refreshed = await firstValueFrom(this.authService.refresh());
        token = refreshed.accessToken;
        response = await fetch(`${environment.apiUrl}/assistant/stream`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ message: trimmed, history: historyPayload }),
          signal: this.abortController.signal,
        });
      }

      if (!response.ok || !response.body) {
        throw new Error(`HTTP ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';
      let currentEvent = 'message';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line) continue;
          if (line.startsWith('event:')) {
            currentEvent = line.slice(6).trim();
          } else if (line.startsWith('data:')) {
            const dataStr = line.slice(5).trim();
            try {
              const payload = JSON.parse(dataStr) as {
                delta?: string;
                toolsUsed?: string[];
                pendingAction?: PendingAssistantAction;
                provider?: 'ai' | 'rule-based';
              };
              if (currentEvent === 'meta') {
                this.patchMessage(session.id, assistantId, {
                  toolsUsed: payload.toolsUsed,
                  pendingAction: payload.pendingAction,
                });
              } else if (currentEvent === 'chunk' && payload.delta) {
                this.appendMessageText(session.id, assistantId, payload.delta);
              } else if (currentEvent === 'done') {
                this.patchMessage(session.id, assistantId, { provider: payload.provider });
              }
            } catch {
              // Ignore partial event payload
            }
          }
        }
      }
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        this.patchMessage(session.id, assistantId, {
          text: 'خطا در دریافت پاسخ از سرور دستیار هوشمند. لطفاً دوباره تلاش کنید.',
          error: true,
        });
      }
    } finally {
      this.isStreaming.set(false);
      this.abortController = null;
      this.subService.loadMySubscription();
    }
  }

  private appendMessageText(sessionId: string, msgId: string, delta: string): void {
    this.sessions.update((list) =>
      list.map((s) =>
        s.id === sessionId
          ? {
              ...s,
              messages: s.messages.map((m) =>
                m.id === msgId ? { ...m, text: m.text + delta } : m
              ),
            }
          : s
      )
    );
  }

  private patchMessage(sessionId: string, msgId: string, patch: Partial<ChatMessage>): void {
    this.sessions.update((list) =>
      list.map((s) =>
        s.id === sessionId
          ? {
              ...s,
              messages: s.messages.map((m) => (m.id === msgId ? { ...m, ...patch } : m)),
            }
          : s
      )
    );
  }

  private welcomeMessage(): ChatMessage {
    return {
      id: 'welcome',
      role: 'assistant',
      text: 'سلام! من دستیار فروش هوشمند **بیزورا** هستم. می‌توانید درباره فروش، موجودی انبار، مشتریان و فاکتورها بپرسید یا درخواست پیش‌فاکتور بدهید.',
      time: 'الان',
    };
  }

  private createDefaultSession(): ChatSession {
    return {
      id: `sess-${Date.now()}`,
      title: 'گفتگوی جدید',
      updatedAt: 'هم‌اکنون',
      messages: [this.welcomeMessage()],
    };
  }

  private loadSessions(): ChatSession[] {
    try {
      const raw = localStorage.getItem(SESSIONS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ChatSession[];
        if (parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore
    }
    return [this.createDefaultSession()];
  }
}
