import { Component } from '@angular/core';
import { CHAIRMAN } from '../../../core/site-data';

@Component({
  selector: 'app-leader',
  templateUrl: './leader.html',
  styleUrl: './leader.css',
  standalone: false,
})
export class Leader {
  readonly chairman = CHAIRMAN;
}
