import { Component, OnDestroy, ViewEncapsulation, inject, signal } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { AuthService } from '../core/auth.service';
import { ToastService } from '../core/toast.service';

interface NavItem {
  path: string;
  label: string;
  icon: string;
  superAdmin?: boolean;
  exact?: boolean;
}

/** Frame of every admin page: side menu, top bar, messages. Also hosts all admin styles. */
@Component({
  selector: 'adm-shell',
  templateUrl: './shell.html',
  styleUrl: '../admin.css',
  encapsulation: ViewEncapsulation.None,
  standalone: false,
})
export class Shell implements OnDestroy {
  readonly auth = inject(AuthService);
  readonly toasts = inject(ToastService);
  private readonly meta = inject(Meta);
  private readonly sub: Subscription;

  readonly menuOpen = signal(false);

  readonly groups: { title: string; items: NavItem[] }[] = [
    {
      title: '',
      items: [{ path: '/admin', label: 'მიმოხილვა', icon: 'M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z', exact: true }],
    },
    {
      title: 'კონტენტი',
      items: [
        { path: '/admin/news', label: 'სიახლეები', icon: 'M20 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1zM6 7h5v5H6V7zm0 7h12v2H6v-2zm7-5h5v2h-5V9zm0-2h5v1h-5V7z' },
        { path: '/admin/videos', label: 'ვიდეო არქივი', icon: 'M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z' },
        { path: '/admin/photos', label: 'ფოტოები', icon: 'M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2zM8.5 13.5l2.5 3 3.5-4.5 4.5 6H5l3.5-4.5z' },
        { path: '/admin/team', label: 'გუნდი და პოლიტიკოსები', icon: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z' },
        { path: '/admin/regions', label: 'რეგიონული ოფისები', icon: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z' },
        { path: '/admin/texts', label: 'საიტის ტექსტები', icon: 'M5 4v3h5.5v12h3V7H19V4H5z' },
        { path: '/admin/settings', label: 'კონტაქტი და სოც. ქსელები', icon: 'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84a.48.48 0 0 0-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.48.48 0 0 0-.59.22L2.74 8.87a.47.47 0 0 0 .12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.47.47 0 0 0-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z' },
      ],
    },
    {
      title: 'შემოსული',
      items: [
        { path: '/admin/inbox', label: 'განაცხადები და წერილები', icon: 'M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z' },
      ],
    },
    {
      title: 'ადმინისტრირება',
      items: [
        { path: '/admin/users', label: 'ადმინისტრატორები', icon: 'M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z', superAdmin: true },
        { path: '/admin/audit', label: 'ცვლილებების ისტორია', icon: 'M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z', superAdmin: true },
        { path: '/admin/account', label: 'ჩემი ანგარიში', icon: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z' },
      ],
    },
  ];

  constructor() {
    // Keep admin pages out of search engines.
    this.meta.updateTag({ name: 'robots', content: 'noindex, nofollow' });
    this.sub = inject(Router)
      .events.pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => this.menuOpen.set(false));
    void this.auth.refresh().catch(() => undefined);
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
    this.meta.removeTag('name="robots"');
  }

  visible(items: NavItem[]): NavItem[] {
    return items.filter((i) => !i.superAdmin || this.auth.isSuperAdmin());
  }

  roleLabel(): string {
    return this.auth.isSuperAdmin() ? 'მთავარი ადმინისტრატორი' : 'რედაქტორი';
  }
}
