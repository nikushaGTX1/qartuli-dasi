import { Component, inject } from '@angular/core';
import { I18n } from '../../../core/i18n/i18n.service';

/** Texts live in core/i18n (history.items). */
@Component({
  selector: 'app-history',
  templateUrl: './history.html',
  styleUrl: './history.css',
  standalone: false,
})
export class History {
  readonly t = inject(I18n).dict;
}
