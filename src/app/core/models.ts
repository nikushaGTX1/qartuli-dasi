export type NewsCategory = 'statement' | 'meeting' | 'regions' | 'video';

export interface NewsItem {
  id: number;
  category: NewsCategory;
  date: string;
  title: string;
  summary: string;
  /** Article body, one string per paragraph. */
  body: string[];
  image: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: 'facebook' | 'instagram' | 'youtube' | 'tiktok';
}
