import { DOCUMENT, Injectable, computed, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Dict, ka } from './ka';
import { en } from './en';
import { ru } from './ru';

export type Lang = 'ka' | 'en' | 'ru';

export const LANGUAGES: { code: Lang; short: string; name: string }[] = [
  { code: 'ka', short: 'ქარ', name: 'ქართული' },
  { code: 'en', short: 'ENG', name: 'English' },
  { code: 'ru', short: 'РУС', name: 'Русский' },
];

const DICTS: Record<Lang, Dict> = { ka, en, ru };
const STORAGE_KEY = 'dasi-lang';

/** Key of a browser-tab title in Dict['titles']. */
export type TitleKey = keyof Dict['titles'];

/**
 * Text that can differ per language. A plain string is used for every language;
 * an object gives each language its own text and falls back to Georgian.
 */
export type Localized = string | ({ ka: string } & Partial<Record<Lang, string>>);

export function loc(value: Localized, lang: Lang): string {
  return typeof value === 'string' ? value : (value[lang] ?? value.ka);
}

@Injectable({ providedIn: 'root' })
export class I18n {
  private readonly doc = inject(DOCUMENT);
  private readonly titleService = inject(Title);

  readonly languages = LANGUAGES;
  readonly lang = signal<Lang>(this.initialLang());
  /** All texts of the current language. Templates use it as t().section.key */
  readonly dict = computed(() => DICTS[this.lang()]);

  private titleKey: TitleKey = 'home';

  constructor() {
    this.doc.documentElement.lang = this.lang();
  }

  setLang(lang: Lang): void {
    if (lang === this.lang()) return;
    this.lang.set(lang);
    this.doc.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable — the choice just won't be remembered */
    }
    this.applyTitle();
  }

  /** Called by the router (TitleStrategy) on every navigation. */
  setTitle(key: TitleKey): void {
    this.titleKey = key;
    this.applyTitle();
  }

  private applyTitle(): void {
    const d = this.dict();
    const page = d.titles[this.titleKey];
    this.titleService.setTitle(this.titleKey === 'home' ? page : `${page} — ${d.brand.name}`);
  }

  private initialLang(): Lang {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'ka' || saved === 'en' || saved === 'ru') return saved;
    } catch {
      /* ignore */
    }
    return 'ka';
  }
}
