import { Injectable } from '@angular/core';
import { NewsCategory, NewsItem } from './models';

const COVERS: Record<NewsCategory, string> = {
  'განცხადება': 'images/news-statement.svg',
  'შეხვედრა': 'images/news-meeting.svg',
  'რეგიონები': 'images/news-regions.svg',
  'ვიდეო': 'images/news-video.svg',
};

const BODY = [
  '[სიახლის პირველი აბზაცი — რა მოხდა, სად და როდის.]',
  '[მეორე აბზაცი — დეტალები, მონაწილეები და პარტიის პოზიცია.]',
  '[მესამე აბზაცი — შემდეგი ნაბიჯები ან დასკვნა.]',
];

function item(id: number, category: NewsCategory): NewsItem {
  return {
    id,
    category,
    date: '[თარიღი]',
    title: `[სიახლის სათაური ${id}]`,
    summary: '[სიახლის მოკლე შინაარსი, ორი-სამი ხაზი.]',
    body: BODY,
    image: COVERS[category],
  };
}

/**
 * News source for the site.
 * TODO: replace the static list with HttpClient calls to the .NET API
 * (e.g. GET /api/news and GET /api/news/{id}).
 */
@Injectable({ providedIn: 'root' })
export class NewsService {
  readonly categories: NewsCategory[] = ['განცხადება', 'შეხვედრა', 'რეგიონები', 'ვიდეო'];

  private readonly items: NewsItem[] = [
    item(1, 'განცხადება'),
    item(2, 'შეხვედრა'),
    item(3, 'რეგიონები'),
    item(4, 'ვიდეო'),
    item(5, 'განცხადება'),
    item(6, 'შეხვედრა'),
    item(7, 'რეგიონები'),
    item(8, 'განცხადება'),
    item(9, 'ვიდეო'),
  ];

  all(): NewsItem[] {
    return this.items;
  }

  latest(count: number): NewsItem[] {
    return this.items.slice(0, count);
  }

  byId(id: number): NewsItem | undefined {
    return this.items.find((n) => n.id === id);
  }

  related(id: number, count = 3): NewsItem[] {
    return this.items.filter((n) => n.id !== id).slice(0, count);
  }
}
