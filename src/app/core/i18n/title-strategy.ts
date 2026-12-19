import { Injectable, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { I18n, TitleKey } from './i18n.service';

/** Sets the browser-tab title from each route's `data.titleKey`, in the current language. */
@Injectable()
export class I18nTitleStrategy extends TitleStrategy {
  private readonly i18n = inject(I18n);
  private readonly title = inject(Title);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    let route = snapshot.root;
    while (route.firstChild) route = route.firstChild;
    const adminTitle = route.data['adminTitle'] as string | undefined;
    if (adminTitle) {
      this.i18n.setTitle(null);
      this.title.setTitle(`${adminTitle} — ადმინ პანელი`);
      return;
    }
    const key = (route.data['titleKey'] as TitleKey | undefined) ?? 'home';
    this.i18n.setTitle(key);
  }
}
