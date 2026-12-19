import { Component, inject } from '@angular/core';
import { PeopleService } from '../../../core/people.service';
import { I18n } from '../../../core/i18n/i18n.service';

@Component({
  selector: 'app-leader',
  templateUrl: './leader.html',
  styleUrl: './leader.css',
  standalone: false,
})
export class Leader {
  readonly t = inject(I18n).dict;
  readonly chairman = inject(PeopleService).chairman;
}
