import { HttpErrorResponse } from '@angular/common/http';
import { Component, ViewEncapsulation, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { errorMessage } from '../core/admin-api';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'adm-login',
  templateUrl: './login.html',
  styleUrl: '../admin.css',
  encapsulation: ViewEncapsulation.None,
  standalone: false,
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly form = inject(NonNullableFormBuilder).group({
    email: ['', [Validators.required, Validators.email, Validators.maxLength(200)]],
    password: ['', [Validators.required, Validators.maxLength(128)]],
  });

  readonly busy = signal(false);
  readonly error = signal('');
  readonly showPassword = signal(false);
  readonly expired = this.route.snapshot.queryParamMap.get('reason') === 'expired';

  async submit(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.busy()) return;
    this.busy.set(true);
    this.error.set('');
    const { email, password } = this.form.getRawValue();
    try {
      await this.auth.login(email.trim(), password);
      const next = this.route.snapshot.queryParamMap.get('next');
      // Only go back to an admin page — never to an address taken from the link.
      await this.router.navigateByUrl(next?.startsWith('/admin') && !next.startsWith('//') ? next : '/admin');
    } catch (err) {
      this.form.controls.password.reset();
      this.error.set(
        err instanceof HttpErrorResponse && err.status === 401 ? 'ელფოსტა ან პაროლი არასწორია.' : errorMessage(err),
      );
    } finally {
      this.busy.set(false);
    }
  }
}
