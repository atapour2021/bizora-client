import { Component, inject, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NAV_GROUPS } from '../../models/navigation.model';
import { LayoutService } from '../../services/layout.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, MatIconModule, MatTooltipModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  readonly layoutService = inject(LayoutService);
  readonly navGroups = NAV_GROUPS;

  readonly isDrawer = input<boolean>(false);
  readonly itemClicked = output<void>();

  get isCollapsed(): boolean {
    return !this.isDrawer() && this.layoutService.sidebarCollapsed();
  }

  onNavClick(): void {
    this.itemClicked.emit();
  }
}
