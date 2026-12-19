import { Component, computed, inject } from '@angular/core';
import { NewsService } from '../../../core/news.service';
import { I18n } from '../../../core/i18n/i18n.service';

@Component({
  selector: 'app-news',
  templateUrl: './news.html',
  styleUrl: './news.css',
  standalone: false,
})
export class News {
  private readonly news = inject(NewsService);
  readonly t = inject(I18n).dict;
  /** The section is hidden until there is at least one published story. */
  readonly latestNews = computed(() => this.news.latest(4));
  readonly featured = computed(() => this.latestNews()[0]);
  readonly latest = computed(() => this.latestNews().slice(1));
}
