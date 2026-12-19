import { Component, inject } from '@angular/core';
import { I18n } from '../../core/i18n/i18n.service';

@Component({
  selector: 'app-program-page',
  templateUrl: './program-page.html',
  styleUrl: './program-page.css',
  standalone: false,
})
export class ProgramPage {
  readonly t = inject(I18n).dict;

  number(i: number): string {
    return String(i + 1).padStart(2, '0');
  }
}
