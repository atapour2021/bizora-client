import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { environment } from '../../../environments/environment';

export interface PlanDto {
  id: string;
  code: 'starter' | 'pro' | 'enterprise';
  name: string;
  priceToman: number;
  monthlyTokenLimit: number;
  monthlyImageLimit: number;
  maxProducts: number;
  maxWarehouses: number;
  features: {
    ocr: boolean;
    contentStudio: boolean;
    analytics: boolean;
    accounting: boolean;
  };
}

export interface MySubscriptionDto {
  id: string;
  plan: PlanDto;
  tokensUsed: number;
  imagesUsed: number;
  bonusTokens: number;
  totalLimit: number;
  remainingTokens: number;
  usagePercent: number;
  needsRecharge: boolean;
}

export interface AdminUserUsageDto {
  userId: string;
  fullName: string;
  email: string;
  role: string;
  planName: string;
  tokensUsed: number;
  tokenLimit: number;
  imagesUsed: number;
}

export interface WalletTransactionDto {
  id: string;
  type: 'charge' | 'plan_purchase' | 'token_recharge' | 'admin_adjust';
  amountToman: number;
  description: string;
  createdAt: string;
}

export interface MyWalletResponse {
  wallet: { id: string; userId: string; balanceToman: number };
  transactions: WalletTransactionDto[];
}

export interface AdminWalletDto {
  userId: string;
  fullName: string;
  email: string;
  role: string;
  balanceToman: number;
}

@Injectable({ providedIn: 'root' })
export class SubscriptionService {
  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/subscriptions`;

  readonly plans = signal<PlanDto[]>([]);
  readonly mySubscription = signal<MySubscriptionDto | null>(null);
  readonly adminUsage = signal<AdminUserUsageDto[]>([]);
  readonly myWallet = signal<MyWalletResponse | null>(null);
  readonly adminWallets = signal<AdminWalletDto[]>([]);

  loadPlans(): void {
    this.http.get<PlanDto[]>(`${this.api}/plans`).subscribe({
      next: (list) => this.plans.set(list),
    });
  }

  loadMySubscription(): void {
    this.http.get<MySubscriptionDto>(`${this.api}/me`).subscribe({
      next: (sub) => this.mySubscription.set(sub),
    });
  }

  upgradePlan(planCode: 'starter' | 'pro' | 'enterprise') {
    return this.http.post<MySubscriptionDto>(`${this.api}/upgrade`, { planCode });
  }

  rechargeTokens(tokens: number) {
    return this.http.post<MySubscriptionDto>(`${this.api}/recharge`, { tokens });
  }

  loadAdminUsage(): void {
    this.http.get<AdminUserUsageDto[]>(`${this.api}/admin/usage`).subscribe({
      next: (list) => this.adminUsage.set(list),
    });
  }

  adminRechargeUser(userId: string, tokens: number) {
    return this.http.post<MySubscriptionDto>(`${this.api}/admin/recharge/${userId}`, { tokens });
  }

  loadMyWallet(): void {
    this.http.get<MyWalletResponse>(`${this.api}/wallet/me`).subscribe({
      next: (res) => this.myWallet.set(res),
    });
  }

  chargeWallet(amountToman: number) {
    return this.http.post<MyWalletResponse>(`${this.api}/wallet/charge`, { amountToman });
  }

  loadAdminWallets(): void {
    this.http.get<AdminWalletDto[]>(`${this.api}/admin/wallets`).subscribe({
      next: (list) => this.adminWallets.set(list),
    });
  }

  adminAdjustWallet(userId: string, amountToman: number, description?: string) {
    return this.http.post<MyWalletResponse>(`${this.api}/admin/wallets/${userId}/adjust`, {
      amountToman,
      description,
    });
  }
}
