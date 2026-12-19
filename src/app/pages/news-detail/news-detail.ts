import { Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { ApiNews, NewsService } from '../../core/news.service';
import { I18n } from '../../core/i18n/i18n.service';

@Component({
  selector: 'app-news-detail',
  templateUrl: './news-detail.html',
  styleUrl: './news-detail.css',
  standalone: false,
})
export class NewsDetail {
  private readonly news = inject(NewsService);
  private readonly i18n = inject(I18n);
  readonly t = this.i18n.dict;

  /** Bound from the :id route parameter (withComponentInputBinding). */
  readonly id = input.required<string>();

  /** null = loading, undefined = not found. */
  private readonly loaded = signal<ApiNews | 'placeholder' | undefined | null>(null);

  readonly loading = computed(() => this.loaded() === null);
  readonly article = computed(() => {
    this.i18n.lang();
    const n = this.loaded();
    return n ? this.news.view(n, Number(this.id())) : undefined;
  });
  readonly related = computed(() => this.news.related(Number(this.id())));

  constructor() {
    effect(() => {
      const id = Number(this.id());
      untracked(() => {
        this.loaded.set(null);
        this.copied.set(false);
        void this.news.load(id).then((n) => {
          if (Number(this.id()) === id) this.loaded.set(n);
        });
      });
    });
  }

  shareUrl(network: 'facebook' | 'x'): string {
    const url = encodeURIComponent(window.location.href);
    return network === 'facebook'
      ? `https://www.facebook.com/sharer/sharer.php?u=${url}`
      : `https://twitter.com/intent/tweet?url=${url}`;
  }

  readonly copied = signal(false);
  copyLink(): void {
    navigator.clipboard?.writeText(window.location.href).then(() => this.copied.set(true));
  }
}
