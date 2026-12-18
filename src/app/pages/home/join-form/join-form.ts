import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-join-form',
  templateUrl: './join-form.html',
  styleUrl: './join-form.css',
  standalone: false,
})
export class JoinForm {
  private readonly fb = inject(FormBuilder);

  readonly regions = [
    'თბილისი',
    'აჭარა',
    'გურია',
    'იმერეთი',
    'კახეთი',
    'მცხეთა-მთიანეთი',
    'რაჭა-ლეჩხუმი და ქვემო სვანეთი',
    'სამეგრელო-ზემო სვანეთი',
    'სამცხე-ჯავახეთი',
    'ქვემო ქართლი',
    'შიდა ქართლი',
  ];

  readonly form = this.fb.nonNullable.group({
    firstName: ['', [Validators.required, Validators.maxLength(50)]],
    lastName: ['', [Validators.required, Validators.maxLength(50)]],
    phone: ['', [Validators.required, Validators.pattern(/^\+?[0-9\s-]{9,15}$/)]],
    region: ['', Validators.required],
    consent: [false, Validators.requiredTrue],
  });

  readonly submitted = signal(false);

  showError(name: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || c.dirty);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // TODO: send to the backend, e.g. POST /api/members with this.form.getRawValue()
    this.submitted.set(true);
    this.form.reset();
  }
}
