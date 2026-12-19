import { Component, input, signal } from '@angular/core';
import { L10nGroup } from '../forms';

type Lang = 'ka' | 'en' | 'ru';

/**
 * One text in three languages, with ka / en / ru tabs.
 * Empty English or Russian falls back to Georgian on the site.
 */
@Component({
  selector: 'adm-loc-field',
  templateUrl: './loc-field.html',
  standalone: false,
})
export class LocField {
  readonly group = input.required<L10nGroup>();
  readonly label = input.required<string>();
  /** Rows for a multi-line text; 0 = single line. */
  readonly rows = input(0);
  readonly required = input(false);
  readonly hint = input('');

  readonly active = signal<Lang>('ka');
  readonly langs: { code: Lang; label: string }[] = [
    { code: 'ka', label: 'ქართ.' },
    { code: 'en', label: 'English' },
    { code: 'ru', label: 'Русский' },
  ];

  private static nextId = 0;
  readonly id = `loc-${LocField.nextId++}`;

  filled(code: Lang): boolean {
    return !!this.group().controls[code].value?.trim();
  }

  invalid(code: Lang): boolean {
    const c = this.group().controls[code];
    return c.invalid && (c.touched || c.dirty);
  }
}
