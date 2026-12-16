import { Component, inject, input } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { LoadingService } from '../../../core/services/loading.service';

@Component({
  selector: 'app-action-spinner',
  standalone: true,
  imports: [MatProgressSpinnerModule],
  template: `
    @if (active() || loadingService.isMutating()) {
      <mat-spinner diameter="18" class="btn-spinner" />
    }
  `,
  styles: [`
    :host { display: inline-flex; align-items: center; }
    .btn-spinner { margin-left: 6px; }
  `],
})
export class ActionSpinnerComponent {
  readonly loadingService = inject(LoadingService);
  readonly active = input<boolean>(false);
}
