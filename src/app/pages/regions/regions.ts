import { Component } from '@angular/core';
import { REGIONS } from '../../core/site-data';

@Component({
  selector: 'app-regions',
  templateUrl: './regions.html',
  styleUrl: './regions.css',
  standalone: false,
})
export class Regions {
  readonly regions = REGIONS;
}
