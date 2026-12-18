import { Component } from '@angular/core';
import { PARTY } from '../../core/site-data';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrl: './about.css',
  standalone: false,
})
export class About {
  readonly party = PARTY;
  readonly facts = [
    { label: 'დაარსდა', value: '2007 წლის იანვარი' },
    { label: 'თავმჯდომარე', value: 'ჯონდი ბაღათურია' },
    { label: 'პოლიტიკური მიმართულება', value: 'მემარცხენე, ეროვნული' },
    { label: 'სტატუსი', value: 'ოპოზიციური პარტია' },
  ];
}
