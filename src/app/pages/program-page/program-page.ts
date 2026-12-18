import { Component } from '@angular/core';
import { PRINCIPLES } from '../../core/site-data';

@Component({
  selector: 'app-program-page',
  templateUrl: './program-page.html',
  styleUrl: './program-page.css',
  standalone: false,
})
export class ProgramPage {
  readonly principles = PRINCIPLES;

  number(i: number): string {
    return String(i + 1).padStart(2, '0');
  }
}
