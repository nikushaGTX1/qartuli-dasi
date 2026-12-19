import { Component, inject } from '@angular/core';
import { CHAIRMAN_PHOTO, CHAIRMAN_PHOTO_FACE } from '../../../core/site-data';
import { I18n } from '../../../core/i18n/i18n.service';

@Component({
  selector: 'app-leader',
  templateUrl: './leader.html',
  styleUrl: './leader.css',
  standalone: false,
})
export class Leader {
  readonly t = inject(I18n).dict;
  readonly photo = CHAIRMAN_PHOTO;
  readonly face = CHAIRMAN_PHOTO_FACE;
}
