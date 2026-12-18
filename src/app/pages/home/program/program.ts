import { Component } from '@angular/core';
import { PRINCIPLES } from '../../../core/site-data';

@Component({
  selector: 'app-program',
  templateUrl: './program.html',
  styleUrl: './program.css',
  standalone: false,
})
export class Program {
  readonly priorities = PRINCIPLES;

  number(i: number): string {
    return String(i + 1).padStart(2, '0');
  }
}
