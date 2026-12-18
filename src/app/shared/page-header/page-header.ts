import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  templateUrl: './page-header.html',
  styleUrl: './page-header.css',
  standalone: false,
})
export class PageHeader {
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
  /** Breadcrumb trail after "მთავარი"; the last entry is the current page. */
  readonly crumbs = input<{ label: string; link?: string }[]>([]);
}
