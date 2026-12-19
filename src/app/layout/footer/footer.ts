import { Component, computed, inject, signal } from '@angular/core';
import { FormsApi } from '../../core/forms-api.service';
import { I18n } from '../../core/i18n/i18n.service';
import { SiteContent } from '../../core/site-content.service';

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
  readonly party = inject(SiteContent).party;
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

  private readonly forms = inject(FormsApi);
  readonly newsletterSent = signal(false);
  readonly newsletterSending = signal(false);
  readonly newsletterError = signal('');

  async subscribe(event: Event): Promise<void> {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const email = (form.elements.namedItem('email') as HTMLInputElement | null)?.value ?? '';
    const website = (form.elements.namedItem('website') as HTMLInputElement | null)?.value ?? '';
    if (!email.trim() || !form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (this.newsletterSending()) return;
    this.newsletterSending.set(true);
    this.newsletterError.set('');
    try {
      await this.forms.newsletter({ email: email.trim(), website });
      this.newsletterSent.set(true);
    } catch (err) {
      this.newsletterError.set(this.forms.errorText(err));
    } finally {
      this.newsletterSending.set(false);
    }
  }
}
