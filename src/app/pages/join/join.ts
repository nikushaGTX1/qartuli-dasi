import { Component, inject } from '@angular/core';
import { I18n } from '../../core/i18n/i18n.service';

@Component({
  selector: 'app-join',
  templateUrl: './join.html',
  styleUrl: './join.css',
  standalone: false,
})
export class Join {
  readonly t = inject(I18n).dict;
}
