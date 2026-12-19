import { Component, computed, inject, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { FormBuilder, Validators } from '@angular/forms';
import { SiteContent } from '../../core/site-content.service';
import { FormsApi } from '../../core/forms-api.service';
import { I18n } from '../../core/i18n/i18n.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  styleUrl: './contact.css',
  standalone: false,
})
export class Contact {
  private readonly fb = inject(FormBuilder);
  readonly party = inject(SiteContent).party;
  readonly t = inject(I18n).dict;
  private readonly sanitizer = inject(DomSanitizer);
  /**
   * Google Maps embed. The address from the admin panel is URL-encoded into a fixed
   * https://www.google.com/maps address, so it is safe to trust.
   */
  readonly mapUrl = computed(() => this.sanitizer.bypassSecurityTrustResourceUrl(this.party().mapEmbed));
  private readonly forms = inject(FormsApi);
  readonly sent = signal(false);
  readonly sending = signal(false);
  readonly error = signal('');

  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    subject: [''],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(5000)]],
    website: [''],
  });

  showError(name: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || c.dirty);
  }

  async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    if (this.sending()) return;
    this.sending.set(true);
    this.error.set('');
    try {
      await this.forms.contact(this.form.getRawValue());
      this.sent.set(true);
      this.form.reset();
    } catch (err) {
      this.error.set(this.forms.errorText(err));
    } finally {
      this.sending.set(false);
    }
  }
}
