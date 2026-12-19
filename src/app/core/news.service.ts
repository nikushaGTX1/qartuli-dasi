import { Injectable, computed, inject } from '@angular/core';
import { NewsCategory, NewsItem } from './models';
import { I18n } from './i18n/i18n.service';

const COVERS: Record<NewsCategory, string> = {
  statement: 'images/news-statement.svg',
  meeting: 'images/news-meeting.svg',
  regions: 'images/news-regions.svg',
  video: 'images/news-video.svg',
};

/** Placeholder stories: [id, category]. */
const PLACEHOLDERS: [number, NewsCategory][] = [
  [1, 'statement'],
  [2, 'meeting'],
  [3, 'regions'],
  [4, 'video'],
  [5, 'statement'],
  [6, 'meeting'],
  [7, 'regions'],
  [8, 'statement'],
  [9, 'video'],
];

/**
 * News source for the site, in the current language.
 * TODO: replace the placeholders with HttpClient calls to the .NET API
 * (e.g. GET /api/news?lang=ka and GET /api/news/{id}?lang=ka).
 */
@Injectable({ providedIn: 'root' })
export class NewsService {
  private readonly i18n = inject(I18n);

  readonly categories: NewsCategory[] = ['statement', 'meeting', 'regions', 'video'];

  private readonly items = computed<NewsItem[]>(() => {
    const p = this.i18n.dict().news.placeholder;
    return PLACEHOLDERS.map(([id, category]) => ({
      id,
      category,
      date: p.date,
      title: `${p.title} ${id}`,
      summary: p.summary,
      body: p.body,
      image: COVERS[category],
    }));
  });

  all(): NewsItem[] {
    return this.items();
  }

  latest(count: number): NewsItem[] {
    return this.items().slice(0, count);
  }

  byId(id: number): NewsItem | undefined {
    return this.items().find((n) => n.id === id);
  }

  related(id: number, count = 3): NewsItem[] {
    return this.items().filter((n) => n.id !== id).slice(0, count);
  }
}
