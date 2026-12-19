import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { NonNullableFormBuilder } from '@angular/forms';
import { en } from '../../core/i18n/en';
import { ka } from '../../core/i18n/ka';
import { ru } from '../../core/i18n/ru';
import { flattenTexts, getText } from '../../core/i18n/text-paths';
import { AdminApi, errorMessage } from '../core/admin-api';
import { SiteText } from '../core/models';
import { ToastService } from '../core/toast.service';

/** Sections of the site, in the order of the menu, with Georgian names for the admin. */
const SECTIONS: Record<string, string> = {
  hero: 'მთავარი — დიდი ბანერი',
  quick: 'მთავარი — სწრაფი ბმულები',
  chairman: 'თავმჯდომარე (მთავარ გვერდზე)',
  program: 'პროგრამა და პრინციპები',
  about: 'ჩვენს შესახებ',
  history: 'ისტორია',
  team: 'გუნდის გვერდი',
  news: 'სიახლეების გვერდი',
  archive: 'ვიდეო არქივის გვერდი',
  regions: 'რეგიონების გვერდი',
  join: 'გაწევრიანება',
  contact: 'მისამართი და სამუშაო საათები',
  contactPage: 'კონტაქტის გვერდი',
  footer: 'ქვედა ნაწილი (ფუტერი)',
  nav: 'მენიუ',
  titles: 'ბრაუზერის ჩანართის სათაურები',
  brand: 'პარტიის სახელი',
  common: 'ღილაკები და საერთო წარწერები',
  notFound: 'გვერდი ვერ მოიძებნა (404)',
};

interface Row {
  key: string;
  section: string;
  label: string;
  ka: string;
  en: string;
  ru: string;
  override: SiteText | null;
  long: boolean;
}

@Component({
  selector: 'adm-texts',
  templateUrl: './texts.html',
  standalone: false,
})
export class Texts implements OnInit {
  private readonly api = inject(AdminApi);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(NonNullableFormBuilder);

  readonly sections = Object.entries(SECTIONS).map(([id, title]) => ({ id, title }));
  readonly section = signal('hero');
  readonly query = signal('');
  readonly onlyChanged = signal(false);
  readonly overrides = signal<Map<string, SiteText> | null>(null);
  readonly error = signal('');
  readonly editingKey = signal<string | null>(null);
  readonly saving = signal(false);

  readonly form = this.fb.group({ ka: [''], en: [''], ru: [''] });

  private readonly defaults = flattenTexts(ka)
    .filter(([key]) => !key.startsWith('news.placeholder') && key.split('.')[0] in SECTIONS)
    .map(([key, value]) => ({
      key,
      section: key.split('.')[0],
      label: key.split('.').slice(1).join(' › '),
      ka: value,
      en: getText(en, key) ?? '',
      ru: getText(ru, key) ?? '',
    }));

  readonly rows = computed<Row[]>(() => {
    const ov = this.overrides() ?? new Map<string, SiteText>();
    const q = this.query().trim().toLowerCase();
    return this.defaults
      .filter((d) => (q ? true : d.section === this.section()))
      .map((d) => ({ ...d, override: ov.get(d.key) ?? null, long: d.ka.length > 90 }))
      .filter((r) => !this.onlyChanged() || r.override)
      .filter(
        (r) =>
          !q ||
          [r.ka, r.en, r.ru, r.override?.ka, r.override?.en, r.override?.ru, r.key].some((t) =>
            t?.toLowerCase().includes(q),
          ),
      );
  });

  readonly changedCount = computed(() => {
    const ov = this.overrides();
    if (!ov) return new Map<string, number>();
    const counts = new Map<string, number>();
    for (const key of ov.keys()) {
      const s = key.split('.')[0];
      counts.set(s, (counts.get(s) ?? 0) + 1);
    }
    return counts;
  });

  async ngOnInit(): Promise<void> {
    try {
      const list = await this.api.texts();
      this.overrides.set(new Map(list.map((t) => [t.key, t])));
    } catch (err) {
      this.error.set(errorMessage(err));
    }
  }

  shown(r: Row, lang: 'ka' | 'en' | 'ru'): string {
    return r.override?.[lang] || r[lang];
  }

  edit(r: Row): void {
    if (this.editingKey() && this.form.dirty && !confirm('შეუნახავი ცვლილებები დაიკარგება. გავაგრძელოთ?')) return;
    this.form.reset({ ka: this.shown(r, 'ka'), en: this.shown(r, 'en'), ru: this.shown(r, 'ru') });
    this.editingKey.set(r.key);
  }

  cancel(): void {
    this.form.markAsPristine();
    this.editingKey.set(null);
  }

  async save(r: Row): Promise<void> {
    const v = this.form.getRawValue();
    // Store only what differs from the built-in text, so later fixes to the defaults still show.
    const body = {
      ka: v.ka.trim() && v.ka !== r.ka ? v.ka : null,
      en: v.en.trim() && v.en !== r.en ? v.en : null,
      ru: v.ru.trim() && v.ru !== r.ru ? v.ru : null,
    };
    this.saving.set(true);
    try {
      if (!body.ka && !body.en && !body.ru) {
        if (r.override) await this.api.resetText(r.key);
        this.overrides.update((m) => {
          const n = new Map(m!);
          n.delete(r.key);
          return n;
        });
      } else {
        await this.api.saveText(r.key, body);
        this.overrides.update((m) =>
          new Map(m!).set(r.key, { key: r.key, ...body, updatedAt: new Date().toISOString() }),
        );
      }
      this.form.markAsPristine();
      this.editingKey.set(null);
      this.toast.ok('ტექსტი შენახულია — საიტზე ერთ წუთში გამოჩნდება');
    } catch (err) {
      this.toast.error(errorMessage(err));
    } finally {
      this.saving.set(false);
    }
  }

  async reset(r: Row): Promise<void> {
    if (!confirm('დავაბრუნოთ საწყისი ტექსტი სამივე ენაზე?')) return;
    try {
      await this.api.resetText(r.key);
      this.overrides.update((m) => {
        const n = new Map(m!);
        n.delete(r.key);
        return n;
      });
      if (this.editingKey() === r.key) this.cancel();
      this.toast.ok('საწყისი ტექსტი დაბრუნდა');
    } catch (err) {
      this.toast.error(errorMessage(err));
    }
  }

  sectionTitle(id: string): string {
    return SECTIONS[id] ?? id;
  }

  canLeave(): boolean {
    return !this.editingKey() || !this.form.dirty || confirm('შეუნახავი ცვლილებები დაიკარგება. გავიდეთ?');
  }
}
