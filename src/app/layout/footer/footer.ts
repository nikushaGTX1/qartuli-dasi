import { Component } from '@angular/core';

interface FooterColumn {
  title: string;
  links: { label: string; path: string }[];
}

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.css',
  standalone: false,
})
export class Footer {
  readonly year = new Date().getFullYear();

  readonly columns: FooterColumn[] = [
    {
      title: 'პარტია',
      links: [
        { label: 'ჩვენს შესახებ', path: '/about' },
        { label: 'პროგრამა', path: '/program' },
        { label: 'გუნდი', path: '/team' },
        { label: 'რეგიონები', path: '/regions' },
      ],
    },
    {
      title: 'მედია',
      links: [
        { label: 'სიახლეები', path: '/news' },
        { label: 'გაწევრიანება', path: '/join' },
        { label: 'შემოწირულობა', path: '/join' },
        { label: 'კონტაქტი', path: '/contact' },
      ],
    },
  ];

  newsletterSent = false;

  subscribe(event: Event): void {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const email = (form.elements.namedItem('email') as HTMLInputElement | null)?.value ?? '';
    if (!email.trim() || !form.checkValidity()) {
      form.reportValidity();
      return;
    }
    // TODO: connect to the newsletter API
    this.newsletterSent = true;
  }
}
