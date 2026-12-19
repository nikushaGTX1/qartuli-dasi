import { Component, inject } from '@angular/core';
import { I18n } from '../../../core/i18n/i18n.service';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  standalone: false,
})
export class Hero {
  readonly t = inject(I18n).dict;
  /** Eight-pointed star taken from the logo, used as a faint background pattern. */
  readonly starPoints =
    '23,12 16.62,13.91 19.78,19.78 13.91,16.62 12,23 10.09,16.62 4.22,19.78 7.38,13.91 1,12 7.38,10.09 4.22,4.22 10.09,7.38 12,1 13.91,7.38 19.78,4.22 16.62,10.09';

  readonly stars = [
    { size: 120, left: '4%', top: '12%' },
    { size: 60, left: '38%', top: '8%' },
    { size: 80, left: '30%', top: '78%' },
    { size: 44, left: '12%', top: '72%' },
    { size: 36, left: '92%', top: '10%' },
  ];
}
