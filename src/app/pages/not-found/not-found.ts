import { Component, inject } from '@angular/core';
import { I18n } from '../../core/i18n/i18n.service';

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.html',
  styleUrl: './not-found.css',
  standalone: false,
})
export class NotFound {
  readonly t = inject(I18n).dict;
}
