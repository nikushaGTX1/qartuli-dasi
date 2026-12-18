import { Component } from '@angular/core';

@Component({
  selector: 'app-join',
  templateUrl: './join.html',
  styleUrl: './join.css',
  standalone: false,
})
export class Join {
  readonly reasons = [
    { title: 'მოხალისეობა', text: 'მიიღე მონაწილეობა პარტიის კამპანიებსა და ღონისძიებებში.' },
    { title: 'ადგილობრივი შეხვედრები', text: 'შეხვდი პარტიის წევრებს შენს ქალაქსა და რეგიონში.' },
    { title: 'არჩევნები', text: 'დაგვეხმარე არჩევნებში — როგორც დამკვირვებელი ან აქტივისტი.' },
  ];
}
