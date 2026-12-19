import { Component, inject } from '@angular/core';
import { PeopleService } from '../../core/people.service';
import { I18n } from '../../core/i18n/i18n.service';

@Component({
  selector: 'app-team',
  templateUrl: './team.html',
  styleUrl: './team.css',
  standalone: false,
})
export class Team {
  readonly t = inject(I18n).dict;
  private readonly people = inject(PeopleService);
  readonly chairman = this.people.chairman;
  readonly members = this.people.members;
}
