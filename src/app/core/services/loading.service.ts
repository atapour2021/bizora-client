import { Injectable, computed, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  private readonly getCount = signal(0);
  private readonly mutationCount = signal(0);

  readonly isFetching = computed(() => this.getCount() > 0);
  readonly isMutating = computed(() => this.mutationCount() > 0);

  start(method: string): void {
    if (method.toUpperCase() === 'GET') {
      this.getCount.update((c) => c + 1);
    } else {
      this.mutationCount.update((c) => c + 1);
    }
  }

  stop(method: string): void {
    if (method.toUpperCase() === 'GET') {
      this.getCount.update((c) => Math.max(0, c - 1));
    } else {
      this.mutationCount.update((c) => Math.max(0, c - 1));
    }
  }
}
