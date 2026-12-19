import { Component, inject } from '@angular/core';
import { I18n } from '../../../core/i18n/i18n.service';

@Component({
  selector: 'app-program',
  templateUrl: './program.html',
  styleUrl: './program.css',
  standalone: false,
})
export class Program {
  readonly t = inject(I18n).dict;

  number(i: number): string {
    return String(i + 1).padStart(2, '0');
  }
}
