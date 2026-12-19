import { Component, inject, input } from '@angular/core';
import { I18n } from '../../core/i18n/i18n.service';

@Component({
  selector: 'app-page-header',
  templateUrl: './page-header.html',
  styleUrl: './page-header.css',
  standalone: false,
})
export class PageHeader {
  readonly t = inject(I18n).dict;
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
  /** Breadcrumb trail after "მთავარი"; the last entry is the current page. */
  readonly crumbs = input<{ label: string; link?: string }[]>([]);
}
