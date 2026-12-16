import { Component, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IonLabel, IonTabBar, IonTabButton } from '@ionic/angular';
import { MOBILE_PRIMARY_TABS } from '../../models/navigation.model';

@Component({
  selector: 'app-mobile-navigation',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, MatIconModule, IonTabBar, IonTabButton, IonLabel],
  templateUrl: './mobile-navigation.component.html',
  styleUrl: './mobile-navigation.component.scss',
})
export class MobileNavigationComponent {
  readonly tabs = MOBILE_PRIMARY_TABS;
  readonly moreClicked = output<void>();

  onMoreClick(): void {
    this.moreClicked.emit();
  }
}
