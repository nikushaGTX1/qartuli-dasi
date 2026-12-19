import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { AdminApi, errorMessage } from '../core/admin-api';
import { NEWS_CATEGORIES, NewsArticle, NewsCategory } from '../core/models';
import { ToastService } from '../core/toast.service';
import { formatDate } from '../shared/forms';

@Component({
  selector: 'adm-news-list',
  templateUrl: './news-list.html',
  standalone: false,
})
export class NewsList implements OnInit {
  private readonly api = inject(AdminApi);
  private readonly toast = inject(ToastService);

  readonly items = signal<NewsArticle[] | null>(null);
  readonly error = signal('');
  readonly query = signal('');
  readonly status = signal<'all' | 'published' | 'draft'>('all');
  readonly categories = NEWS_CATEGORIES;
  readonly formatDate = formatDate;

  readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const st = this.status();
    return (this.items() ?? []).filter(
      (n) =>
        (st === 'all' || (st === 'published') === n.isPublished) &&
        (!q || [n.title.ka, n.title.en, n.title.ru].some((t) => t?.toLowerCase().includes(q))),
    );
  });

  async ngOnInit(): Promise<void> {
    await this.load();
  }

  async load(): Promise<void> {
    try {
      const list = await this.api.list('news');
      list.sort((a, b) => b.publishedOn.localeCompare(a.publishedOn) || b.id - a.id);
      this.items.set(list);
    } catch (err) {
      this.error.set(errorMessage(err));
    }
  }

  categoryLabel(c: NewsCategory): string {
    return this.categories.find((x) => x.value === c)?.label ?? c;
  }

  async togglePublished(n: NewsArticle): Promise<void> {
    try {
      const saved = await this.api.save('news', n.id, { ...n, isPublished: !n.isPublished });
      this.items.update((list) => list!.map((x) => (x.id === n.id ? saved : x)));
      this.toast.ok(saved.isPublished ? 'გამოქვეყნდა' : 'გადავიდა მონახაზებში');
    } catch (err) {
      this.toast.error(errorMessage(err));
    }
  }

  async remove(n: NewsArticle): Promise<void> {
    if (!confirm(`წავშალოთ „${n.title.ka}"?\nამ მოქმედების დაბრუნება შეუძლებელია.`)) return;
    try {
      await this.api.remove('news', n.id);
      this.items.update((list) => list!.filter((x) => x.id !== n.id));
      this.toast.ok('წაიშალა');
    } catch (err) {
      this.toast.error(errorMessage(err));
    }
  }
}
