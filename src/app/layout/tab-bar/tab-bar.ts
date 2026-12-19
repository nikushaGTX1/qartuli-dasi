import { Component, computed, inject } from '@angular/core';
import { I18n } from '../../core/i18n/i18n.service';

interface Tab {
  key: 'home' | 'news' | 'program' | 'contact';
  path: string;
  icon: string;
}

/** Bottom navigation shown on phones only. */
@Component({
  selector: 'app-tab-bar',
  templateUrl: './tab-bar.html',
  styleUrl: './tab-bar.css',
  standalone: false,
})
export class TabBar {
  readonly t = inject(I18n).dict;
  readonly left: Tab[] = [
    { key: 'home', path: '/', icon: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z' },
    { key: 'news', path: '/news', icon: 'M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M8 9h5M8 13h5' },
  ];
  readonly right: Tab[] = [
    { key: 'program', path: '/program', icon: 'M9 4h6l1 2h3v14H5V6h3zM9 11h6M9 15h4' },
    { key: 'contact', path: '/contact', icon: 'M4 6h16v12H4zM4 7l8 6 8-6' },
  ];
}
