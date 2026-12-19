import { Component, inject } from '@angular/core';
import { I18n } from './core/i18n/i18n.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
})
export class App {
  readonly t = inject(I18n).dict;
}
