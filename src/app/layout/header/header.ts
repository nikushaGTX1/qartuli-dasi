import { Component, DOCUMENT, inject, signal } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';
import { PARTY } from '../../core/site-data';

export interface NavItem {
  label: string;
  path: string;
}

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.css',
  standalone: false,
})
export class Header {
  private readonly doc = inject(DOCUMENT);
  readonly party = PARTY;
  readonly menuOpen = signal(false);

  readonly nav: NavItem[] = [
    { label: 'მთავარი', path: '/' },
    { label: 'ჩვენს შესახებ', path: '/about' },
    { label: 'პროგრამა', path: '/program' },
    { label: 'სიახლეები', path: '/news' },
    { label: 'გუნდი', path: '/team' },
    { label: 'რეგიონები', path: '/regions' },
    { label: 'კონტაქტი', path: '/contact' },
  ];

  constructor() {
    // Close the mobile menu whenever the user navigates (header links, tab bar, browser back).
    inject(Router).events.subscribe((e) => {
      if (e instanceof NavigationStart) this.closeMenu();
    });
  }

  toggleMenu(): void {
    this.setMenu(!this.menuOpen());
  }

  closeMenu(): void {
    this.setMenu(false);
  }

  private setMenu(open: boolean): void {
    this.menuOpen.set(open);
    // Stop the page behind the full-screen menu from scrolling.
    this.doc.body.classList.toggle('menu-open', open);
  }
}
