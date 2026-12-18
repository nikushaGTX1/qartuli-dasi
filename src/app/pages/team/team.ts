import { Component } from '@angular/core';
import { CHAIRMAN, TEAM } from '../../core/site-data';

@Component({
  selector: 'app-team',
  templateUrl: './team.html',
  styleUrl: './team.css',
  standalone: false,
})
export class Team {
  readonly chairman = CHAIRMAN;
  readonly members = TEAM;
}
