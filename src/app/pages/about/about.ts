import { Component, inject } from '@angular/core';
import { I18n } from '../../core/i18n/i18n.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrl: './about.css',
  standalone: false,
})
export class About {
  readonly t = inject(I18n).dict;
}
