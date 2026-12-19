import { Component, computed, inject } from '@angular/core';
import { I18n } from '../../core/i18n/i18n.service';
import { PARTY } from '../../core/site-data';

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
  readonly party = PARTY;
  readonly year = new Date().getFullYear();

  readonly t = inject(I18n).dict;

  readonly columns = computed<FooterColumn[]>(() => {
    const t = this.t();
    return [
      {
        title: t.footer.party,
        links: [
          { label: t.nav.about, path: '/about' },
          { label: t.nav.program, path: '/program' },
          { label: t.nav.team, path: '/team' },
          { label: t.nav.regions, path: '/regions' },
        ],
      },
      {
        title: t.footer.media,
        links: [
          { label: t.nav.news, path: '/news' },
          { label: t.footer.archive, path: '/archive' },
          { label: t.footer.joinLink, path: '/join' },
          { label: t.footer.donate, path: '/join' },
          { label: t.nav.contact, path: '/contact' },
        ],
      },
    ];
  });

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
