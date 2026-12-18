import { Component } from '@angular/core';

@Component({
  selector: 'app-quick-links',
  templateUrl: './quick-links.html',
  styleUrl: './quick-links.css',
  standalone: false,
})
export class QuickLinks {
  readonly links = [
    { title: 'ჩვენს შესახებ', short: 'ჩვენს შესახებ', hint: 'ისტორია და წესდება', path: '/about', icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8h.01' },
    { title: 'ჩვენი პროგრამა', short: 'პროგრამა', hint: 'ძირითადი პრინციპები', path: '/program', icon: 'M9 4h6l1 2h3v14H5V6h3zM9 11h6M9 15h4' },
    { title: 'სიახლეები', short: 'სიახლეები', hint: 'განცხადებები და ვიდეოები', path: '/news', icon: 'M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M8 9h5M8 13h5' },
    { title: 'რეგიონული ოფისები', short: 'რეგიონები', hint: 'იპოვე უახლოესი', path: '/regions', icon: 'M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z' },
  ];
}
