import { Component, inject, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { FormBuilder, Validators } from '@angular/forms';
import { PARTY } from '../../core/site-data';
import { I18n } from '../../core/i18n/i18n.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  styleUrl: './contact.css',
  standalone: false,
})
export class Contact {
  private readonly fb = inject(FormBuilder);
  readonly party = PARTY;
  readonly t = inject(I18n).dict;
  /** Static Google Maps embed URL from site-data — trusted on purpose. */
  readonly mapUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(PARTY.mapEmbed);
  readonly sent = signal(false);

  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    subject: [''],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  showError(name: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || c.dirty);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // TODO: POST /api/contact with this.form.getRawValue()
    this.sent.set(true);
    this.form.reset();
  }
}
