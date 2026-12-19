import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { api } from './api';
import { TextOverride } from './i18n/text-paths';
import { SocialLink } from './models';
import { PARTY, SOCIAL } from './site-data';

/** Text in three languages as the API sends it (empty string = not translated). */
export interface L10n {
  ka: string;
  en: string;
  ru: string;
}

export type SiteLang = 'ka' | 'en' | 'ru';

/** Text in the visitor's language, falling back to Georgian when it isn't translated. */
export function pick(value: Partial<L10n> | null | undefined, lang: SiteLang): string {
  const v = value?.[lang];
  return v && v.trim() ? v : (value?.ka ?? '');
}

export interface ApiTeamMember {
  id: number;
  name: L10n;
  position: L10n;
  bio: L10n;
  photoUrl: string | null;
  isChairman: boolean;
}

export interface ApiRegion {
  id: number;
  name: L10n;
  center: L10n;
  address: L10n;
  phone: string;
}

interface SiteResponse {
  settings: Record<string, string>;
  texts: Record<string, TextOverride>;
  team: ApiTeamMember[];
  regions: ApiRegion[];
}

const SOCIAL_KEYS = ['facebook', 'instagram', 'youtube', 'tiktok'] as const;

/**
 * Content managed in the admin panel: contacts, social links, edited texts, team, regions.
 * Loaded once when the site opens. Until it arrives — or if the API can't be reached —
 * the site shows its built-in content, so it never appears empty.
 */
@Injectable({ providedIn: 'root' })
export class SiteContent {
  private readonly http = inject(HttpClient);
  private readonly data = signal<SiteResponse | null>(null);

  /** true once the API answered. */
  readonly loaded = computed(() => this.data() !== null);
  readonly texts = computed(() => this.data()?.texts ?? {});
  readonly team = computed(() => this.data()?.team ?? null);
  readonly regions = computed(() => this.data()?.regions ?? null);

  readonly party = computed(() => {
    const s = this.data()?.settings ?? {};
    const phone = s['phone']?.trim() || PARTY.phone;
    const mapQuery = s['mapQuery']?.trim();
    return {
      phone,
      phoneHref: phone === PARTY.phone ? PARTY.phoneHref : telHref(phone),
      email: s['email']?.trim() || PARTY.email,
      hasEmail: !!s['email']?.trim(),
      mapEmbed: mapQuery ? 'https://www.google.com/maps?q=' + encodeURIComponent(mapQuery) + '&output=embed' : PARTY.mapEmbed,
      mapLink: mapQuery
        ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(mapQuery)
        : PARTY.mapLink,
    };
  });

  readonly social = computed<SocialLink[]>(() => {
    const s = this.data()?.settings;
    return SOCIAL.map((link) => {
      const key = SOCIAL_KEYS.find((k) => k === link.icon)!;
      const url = s?.[key]?.trim();
      return url && /^https:\/\//i.test(url) ? { ...link, url } : link;
    });
  });

  constructor() {
    this.http.get<SiteResponse>(api('/api/public/site')).subscribe({
      next: (res) => this.data.set(res),
      error: () => {
        /* API unreachable: keep the built-in content */
      },
    });
  }
}

/** "0322 881003" → "tel:+995322881003"; numbers already in +… format are kept. */
function telHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, '');
  if (digits.startsWith('+')) return 'tel:' + digits;
  if (digits.startsWith('995')) return 'tel:+' + digits;
  return 'tel:+995' + digits.replace(/^0/, '');
}
