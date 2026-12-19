import { Component, inject } from '@angular/core';
import { I18n } from '../../core/i18n/i18n.service';

@Component({
  selector: 'app-regions',
  templateUrl: './regions.html',
  styleUrl: './regions.css',
  standalone: false,
})
export class Regions {
  readonly t = inject(I18n).dict;
}
