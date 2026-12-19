import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { I18n } from './core/i18n/i18n.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
})
export class App {
  readonly t = inject(I18n).dict;

  /** The admin panel has its own layout: no public header, footer or tab bar. */
  readonly isAdmin = toSignal(
    inject(Router).events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map((e) => isAdminUrl((e as NavigationEnd).urlAfterRedirects)),
    ),
    { initialValue: isAdminUrl(location.pathname) },
  );
}

function isAdminUrl(url: string): boolean {
  return url === '/admin' || url.startsWith('/admin/') || url.startsWith('/admin?');
}
