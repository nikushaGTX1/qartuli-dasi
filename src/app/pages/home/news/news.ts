import { Component, inject } from '@angular/core';
import { NewsService } from '../../../core/news.service';

@Component({
  selector: 'app-news',
  templateUrl: './news.html',
  styleUrl: './news.css',
  standalone: false,
})
export class News {
  private readonly latestNews = inject(NewsService).latest(4);
  readonly featured = this.latestNews[0];
  readonly latest = this.latestNews.slice(1);
}
