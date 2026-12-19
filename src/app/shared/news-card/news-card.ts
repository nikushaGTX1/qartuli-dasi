import { Component, inject, input } from '@angular/core';
import { I18n } from '../../core/i18n/i18n.service';
import { NewsItem } from '../../core/models';

@Component({
  selector: 'app-news-card',
  templateUrl: './news-card.html',
  styleUrl: './news-card.css',
  standalone: false,
})
export class NewsCard {
  readonly t = inject(I18n).dict;
  readonly item = input.required<NewsItem>();
}
