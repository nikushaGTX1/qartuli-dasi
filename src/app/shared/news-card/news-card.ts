import { Component, input } from '@angular/core';
import { NewsItem } from '../../core/models';

@Component({
  selector: 'app-news-card',
  templateUrl: './news-card.html',
  styleUrl: './news-card.css',
  standalone: false,
})
export class NewsCard {
  readonly item = input.required<NewsItem>();
}
