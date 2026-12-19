import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { FormsApi } from '../../../core/forms-api.service';
import { I18n } from '../../../core/i18n/i18n.service';
import { PeopleService } from '../../../core/people.service';

@Component({
  selector: 'app-join-form',
  templateUrl: './join-form.html',
  styleUrl: './join-form.css',
  standalone: false,
})
export class JoinForm {
  private readonly fb = inject(FormBuilder);

  private readonly forms = inject(FormsApi);
  readonly t = inject(I18n).dict;
  readonly regions = inject(PeopleService).regions;

  readonly form = this.fb.nonNullable.group({
    firstName: ['', [Validators.required, Validators.maxLength(50)]],
    lastName: ['', [Validators.required, Validators.maxLength(50)]],
    phone: ['', [Validators.required, Validators.pattern(/^\+?[0-9\s-]{9,15}$/)]],
    region: ['', Validators.required],
    consent: [false, Validators.requiredTrue],
    website: [''],
  });

  readonly submitted = signal(false);
  readonly sending = signal(false);
  readonly error = signal('');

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
      await this.forms.join(this.form.getRawValue());
      this.submitted.set(true);
      this.form.reset();
    } catch (err) {
      this.error.set(this.forms.errorText(err));
    } finally {
      this.sending.set(false);
    }
  }
}
