import { Component, inject, signal } from '@angular/core';
import { AbstractControl, NonNullableFormBuilder, ValidationErrors, Validators } from '@angular/forms';
import { errorMessage } from '../core/admin-api';
import { AuthService } from '../core/auth.service';
import { ToastService } from '../core/toast.service';
import { strongPassword } from '../users/users';

const matching = (g: AbstractControl): ValidationErrors | null =>
  g.get('newPassword')!.value === g.get('repeat')!.value ? null : { mismatch: true };

@Component({
  selector: 'adm-account',
  templateUrl: './account.html',
  standalone: false,
})
export class Account {
  readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);

  readonly saving = signal(false);
  readonly form = inject(NonNullableFormBuilder).group(
    {
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, strongPassword]],
      repeat: ['', Validators.required],
    },
    { validators: matching },
  );

  async save(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    if (v.newPassword === v.currentPassword) {
      this.toast.error('ახალი პაროლი ძველისგან უნდა განსხვავდებოდეს.');
      return;
    }
    this.saving.set(true);
    try {
      await this.auth.changePassword(v.currentPassword, v.newPassword);
      this.form.reset();
      this.toast.ok('პაროლი შეიცვალა. სხვა მოწყობილობებზე სესიები დაიხურა.');
    } catch (err) {
      this.toast.error(errorMessage(err));
    } finally {
      this.saving.set(false);
    }
  }
}
