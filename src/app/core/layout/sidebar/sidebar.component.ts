import { DecimalPipe } from '@angular/common';
import { Component, OnInit, inject, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NAV_GROUPS } from '../../models/navigation.model';
import { LayoutService } from '../../services/layout.service';
import { SubscriptionService } from '../../services/subscription.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [DecimalPipe, RouterLink, RouterLinkActive, MatIconModule, MatProgressBarModule, MatTooltipModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent implements OnInit {
  readonly layoutService = inject(LayoutService);
  readonly subService = inject(SubscriptionService);
  readonly navGroups = NAV_GROUPS;

  readonly isDrawer = input<boolean>(false);
  readonly itemClicked = output<void>();

  ngOnInit(): void {
    this.subService.loadMySubscription();
  }

  get isCollapsed(): boolean {
    return !this.isDrawer() && this.layoutService.sidebarCollapsed();
  }

  onNavClick(): void {
    this.itemClicked.emit();
  }
}
