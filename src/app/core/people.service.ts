import { Injectable, computed, inject } from '@angular/core';
import { I18n } from './i18n/i18n.service';
import { CHAIRMAN_PHOTO, CHAIRMAN_PHOTO_FACE } from './site-data';
import { SiteContent, pick } from './site-content.service';

export interface Person {
  name: string;
  role: string;
  bio: string;
  /** Large photo ('' = show the party logo). */
  photo: string;
  /** Close-up for small round portraits on phones. */
  face: string;
}

/** Chairman, team and regional offices — from the admin panel, or the built-in texts. */
@Injectable({ providedIn: 'root' })
export class PeopleService {
  private readonly i18n = inject(I18n);
  private readonly content = inject(SiteContent);

  readonly chairman = computed<Person>(() => {
    const lang = this.i18n.lang();
    const t = this.i18n.dict().chairman;
    const c = this.content.team()?.find((m) => m.isChairman);
    if (!c) return { name: t.name, role: t.role, bio: t.bio, photo: CHAIRMAN_PHOTO, face: CHAIRMAN_PHOTO_FACE };
    const photo = c.photoUrl ?? '';
    return {
      name: pick(c.name, lang),
      role: pick(c.position, lang),
      bio: pick(c.bio, lang),
      photo,
      // The built-in photo has a separate face crop; uploaded photos are used as they are.
      face: photo === CHAIRMAN_PHOTO ? CHAIRMAN_PHOTO_FACE : photo,
    };
  });

  /** Team members other than the chairman; null while there are none in the admin panel. */
  readonly members = computed<Person[] | null>(() => {
    const lang = this.i18n.lang();
    const list = this.content.team()?.filter((m) => !m.isChairman) ?? [];
    if (!list.length) return null;
    return list.map((m) => ({
      name: pick(m.name, lang),
      role: pick(m.position, lang),
      bio: pick(m.bio, lang),
      photo: m.photoUrl ?? '',
      face: m.photoUrl ?? '',
    }));
  });

  readonly regions = computed(() => {
    const lang = this.i18n.lang();
    const t = this.i18n.dict().regions;
    const api = this.content.regions();
    if (!api?.length) {
      return t.list.map((r) => ({ region: r.region, center: r.center, address: '', phone: '', tel: '' }));
    }
    return api.map((r) => ({
      region: pick(r.name, lang),
      center: pick(r.center, lang),
      address: pick(r.address, lang),
      phone: r.phone,
      tel: 'tel:' + r.phone.replace(/[^\d+]/g, ''),
    }));
  });
}
