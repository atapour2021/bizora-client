import { Component, inject, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { IonMenu } from '@ionic/angular';
import { LayoutService } from '../../services/layout.service';
import { HeaderComponent } from '../header/header.component';
import { MobileNavigationComponent } from '../mobile-navigation/mobile-navigation.component';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    IonMenu,
    SidebarComponent,
    HeaderComponent,
    MobileNavigationComponent,
  ],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss',
})
export class MainLayoutComponent {
  readonly layoutService = inject(LayoutService);
  private readonly mobileMenu = viewChild<IonMenu>('mobileMenu');

  async openMenu(): Promise<void> {
    await this.mobileMenu()?.open();
  }

  async closeMenu(): Promise<void> {
    await this.mobileMenu()?.close();
  }
}
