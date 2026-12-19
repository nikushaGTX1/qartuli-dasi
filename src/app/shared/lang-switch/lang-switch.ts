import { Component, inject, input } from '@angular/core';
import { I18n } from '../../core/i18n/i18n.service';

/** ქარ / ENG / РУС switch. variant 'bar' = desktop red top bar, 'pill' = mobile menu. */
@Component({
  selector: 'app-lang-switch',
  templateUrl: './lang-switch.html',
  styleUrl: './lang-switch.css',
  standalone: false,
})
export class LangSwitch {
  readonly i18n = inject(I18n);
  readonly variant = input<'bar' | 'pill'>('bar');
}
