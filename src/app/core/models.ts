export type NewsCategory = 'განცხადება' | 'შეხვედრა' | 'რეგიონები' | 'ვიდეო';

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

export interface Principle {
  id: string;
  title: string;
  text: string;
  /** Longer explanation for the program page, one string per paragraph. */
  details: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  bio?: string;
  photo?: string;
}

export interface RegionOffice {
  region: string;
  center: string;
  address: string;
  phone: string;
}
