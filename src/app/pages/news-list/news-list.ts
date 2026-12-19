import { Component, computed, inject, signal } from '@angular/core';
import { NewsCategory } from '../../core/models';
import { NewsService } from '../../core/news.service';
import { I18n } from '../../core/i18n/i18n.service';

const PAGE_SIZE = 6;

@Component({
  selector: 'app-news-list',
  templateUrl: './news-list.html',
  styleUrl: './news-list.css',
  standalone: false,
})
export class NewsList {
  private readonly news = inject(NewsService);
  readonly t = inject(I18n).dict;

  readonly categories = this.news.categories;
  readonly loading = this.news.loading;
  readonly active = signal<NewsCategory | null>(null);
  readonly page = signal(1);

  readonly filtered = computed(() => {
    const cat = this.active();
    return cat ? this.news.all().filter((n) => n.category === cat) : this.news.all();
  });

  readonly pageCount = computed(() => Math.max(1, Math.ceil(this.filtered().length / PAGE_SIZE)));
  readonly pages = computed(() => Array.from({ length: this.pageCount() }, (_, i) => i + 1));
  readonly visible = computed(() => {
    const start = (this.page() - 1) * PAGE_SIZE;
    return this.filtered().slice(start, start + PAGE_SIZE);
  });

  select(cat: NewsCategory | null): void {
    this.active.set(cat);
    this.page.set(1);
  }

  goTo(p: number): void {
    this.page.set(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
