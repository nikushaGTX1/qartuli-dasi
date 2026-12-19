import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { api } from './api';
import { I18n, Lang } from './i18n/i18n.service';
import { NewsCategory, NewsItem } from './models';
import { L10n, pick } from './site-content.service';

const COVERS: Record<NewsCategory, string> = {
  statement: 'images/news-statement.svg',
  meeting: 'images/news-meeting.svg',
  regions: 'images/news-regions.svg',
  video: 'images/news-video.svg',
};

/** Placeholder stories shown only when the API can't be reached: [id, category]. */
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

export interface ApiNews {
  id: number;
  category: NewsCategory;
  publishedOn: string;
  coverImageUrl: string | null;
  title: L10n;
  summary: L10n;
  body?: L10n;
}

const LOCALES: Record<Lang, string> = { ka: 'ka-GE', en: 'en-GB', ru: 'ru-RU' };

export function formatDay(isoDate: string | null | undefined, lang: Lang): string {
  if (!isoDate) return '';
  const d = new Date(`${isoDate.slice(0, 10)}T00:00:00`);
  if (isNaN(d.getTime())) return isoDate;
  return new Intl.DateTimeFormat(LOCALES[lang], { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
}

/**
 * News from the admin panel, in the visitor's language.
 * The latest 50 stories are loaded once; a full story is loaded when it's opened.
 */
@Injectable({ providedIn: 'root' })
export class NewsService {
  private readonly http = inject(HttpClient);
  private readonly i18n = inject(I18n);

  readonly categories: NewsCategory[] = ['statement', 'meeting', 'regions', 'video'];

  /** null = still loading; 'offline' = API unreachable (placeholders are shown). */
  private readonly source = signal<ApiNews[] | null | 'offline'>(null);
  readonly loading = computed(() => this.source() === null);

  private readonly items = computed<NewsItem[]>(() => {
    const src = this.source();
    const lang = this.i18n.lang();
    if (src === 'offline') return this.placeholders();
    return (src ?? []).map((n) => this.toItem(n, lang));
  });

  constructor() {
    this.http.get<{ items: ApiNews[] }>(api('/api/public/news?pageSize=50')).subscribe({
      next: (res) => this.source.set(res.items),
      error: () => this.source.set('offline'),
    });
  }

  all(): NewsItem[] {
    return this.items();
  }

  latest(count: number): NewsItem[] {
    return this.items().slice(0, count);
  }

  related(id: number, count = 3): NewsItem[] {
    return this.items().filter((n) => n.id !== id).slice(0, count);
  }

  /** The full story, or undefined if it doesn't exist (or isn't published). */
  async load(id: number): Promise<ApiNews | 'placeholder' | undefined> {
    if (!Number.isInteger(id) || id <= 0) return undefined;
    try {
      return await firstValueFrom(this.http.get<ApiNews>(api(`/api/public/news/${id}`)));
    } catch (err) {
      const status = (err as { status?: number }).status;
      if (status === 0 && PLACEHOLDERS.some(([pid]) => pid === id)) return 'placeholder';
      return undefined;
    }
  }

  /** A loaded story in the current language. */
  view(n: ApiNews | 'placeholder', id: number): NewsItem | undefined {
    if (n === 'placeholder') return this.placeholders().find((p) => p.id === id);
    return this.toItem(n, this.i18n.lang());
  }

  private toItem(n: ApiNews, lang: Lang): NewsItem {
    const body = pick(n.body, lang);
    return {
      id: n.id,
      category: n.category,
      date: formatDay(n.publishedOn, lang),
      title: pick(n.title, lang),
      summary: pick(n.summary, lang),
      body: body
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean),
      image: n.coverImageUrl || COVERS[n.category],
    };
  }

  private placeholders(): NewsItem[] {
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
  }
}
