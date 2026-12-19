import { Component, computed, inject, input } from '@angular/core';
import { NewsService } from '../../core/news.service';
import { I18n } from '../../core/i18n/i18n.service';

@Component({
  selector: 'app-news-detail',
  templateUrl: './news-detail.html',
  styleUrl: './news-detail.css',
  standalone: false,
})
export class NewsDetail {
  private readonly news = inject(NewsService);
  readonly t = inject(I18n).dict;

  /** Bound from the :id route parameter (withComponentInputBinding). */
  readonly id = input.required<string>();

  readonly article = computed(() => this.news.byId(Number(this.id())));
  readonly related = computed(() => this.news.related(Number(this.id())));

  shareUrl(network: 'facebook' | 'x'): string {
    const url = encodeURIComponent(window.location.href);
    return network === 'facebook'
      ? `https://www.facebook.com/sharer/sharer.php?u=${url}`
      : `https://twitter.com/intent/tweet?url=${url}`;
  }

  copied = false;
  copyLink(): void {
    navigator.clipboard?.writeText(window.location.href).then(() => (this.copied = true));
  }
}
