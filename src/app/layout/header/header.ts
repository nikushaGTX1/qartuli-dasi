import { Component, DOCUMENT, computed, inject, signal } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';
import { SiteContent } from '../../core/site-content.service';
import { I18n } from '../../core/i18n/i18n.service';
import { Dict } from '../../core/i18n/ka';

const NAV: { key: keyof Dict['nav']; path: string }[] = [
  { key: 'home', path: '/' },
  { key: 'about', path: '/about' },
  { key: 'program', path: '/program' },
  { key: 'news', path: '/news' },
  { key: 'archive', path: '/archive' },
  { key: 'team', path: '/team' },
  { key: 'regions', path: '/regions' },
  { key: 'contact', path: '/contact' },
];

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.css',
  standalone: false,
})
export class Header {
  private readonly doc = inject(DOCUMENT);
  readonly t = inject(I18n).dict;
  readonly party = inject(SiteContent).party;
  readonly menuOpen = signal(false);

  readonly nav = computed(() => NAV.map((n) => ({ path: n.path, label: this.t().nav[n.key] })));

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
