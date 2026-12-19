import { Component, OnInit, inject, signal } from '@angular/core';
import { AbstractControl, NonNullableFormBuilder, ValidationErrors, Validators } from '@angular/forms';
import { AdminApi, errorMessage } from '../core/admin-api';
import { AuthService } from '../core/auth.service';
import { AdminUser, Role } from '../core/models';
import { ToastService } from '../core/toast.service';
import { formatDate } from '../shared/forms';

/** Same rule as the API: 10+ characters with letters and digits. */
export const strongPassword = (c: AbstractControl): ValidationErrors | null => {
  const v = String(c.value ?? '');
  if (!v) return null;
  return v.length >= 10 && v.length <= 128 && /\p{L}/u.test(v) && /\d/.test(v) ? null : { weak: true };
};

/** Random password the admin can pass on; the user changes it after signing in. */
export function generatePassword(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
  const bytes = crypto.getRandomValues(new Uint32Array(14));
  const pw = Array.from(bytes, (b) => chars[b % chars.length]).join('');
  return /\d/.test(pw) ? pw : pw.slice(0, -1) + '7';
}

@Component({
  selector: 'adm-users',
  templateUrl: './users.html',
  standalone: false,
})
export class Users implements OnInit {
  private readonly api = inject(AdminApi);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(NonNullableFormBuilder);
  readonly auth = inject(AuthService);
  readonly formatDate = formatDate;

  readonly users = signal<AdminUser[] | null>(null);
  readonly error = signal('');
  readonly saving = signal(false);
  /** null = closed, 0 = new user, otherwise the id being edited. */
  readonly editing = signal<number | null>(null);
  /** Shown once after creating a user or resetting a password. */
  readonly revealed = signal<{ email: string; password: string } | null>(null);

  readonly roles: { value: Role; label: string; text: string }[] = [
    { value: 'Editor', label: 'რედაქტორი', text: 'ცვლის კონტენტს: სიახლეები, ვიდეოები, ფოტოები, გუნდი, ტექსტები, განაცხადები.' },
    { value: 'SuperAdmin', label: 'მთავარი ადმინისტრატორი', text: 'ყველაფერი + ადმინისტრატორების მართვა და ცვლილებების ისტორია.' },
  ];

  readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email, Validators.maxLength(200)]],
    displayName: ['', [Validators.required, Validators.maxLength(100)]],
    role: this.fb.control<Role>('Editor'),
    isActive: [true],
    password: ['', [strongPassword]],
  });

  async ngOnInit(): Promise<void> {
    await this.load();
  }

  private async load(): Promise<void> {
    try {
      this.users.set(await this.api.users());
    } catch (err) {
      this.error.set(errorMessage(err));
    }
  }

  isMe(u: AdminUser): boolean {
    return u.id === this.auth.user()?.id;
  }

  editingMe(): boolean {
    return this.editing() === this.auth.user()?.id;
  }

  roleLabel(r: Role): string {
    return this.roles.find((x) => x.value === r)?.label ?? r;
  }

  openNew(): void {
    this.form.reset({ email: '', displayName: '', role: 'Editor', isActive: true, password: generatePassword() });
    this.form.enable();
    this.form.controls.password.setValidators([Validators.required, strongPassword]);
    this.form.controls.password.updateValueAndValidity();
    this.editing.set(0);
  }

  open(u: AdminUser): void {
    this.form.enable();
    this.form.reset({ email: u.email, displayName: u.displayName, role: u.role, isActive: u.isActive, password: '' });
    this.form.controls.email.disable();
    if (this.isMe(u)) {
      this.form.controls.role.disable();
      this.form.controls.isActive.disable();
    }
    this.form.controls.password.setValidators([strongPassword]);
    this.form.controls.password.updateValueAndValidity();
    this.editing.set(u.id);
  }

  close(): void {
    this.editing.set(null);
  }

  async save(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const id = this.editing();
    const v = this.form.getRawValue();
    this.saving.set(true);
    try {
      if (!id) {
        await this.api.createUser({ email: v.email.trim(), displayName: v.displayName.trim(), role: v.role, password: v.password });
        this.revealed.set({ email: v.email.trim(), password: v.password });
        this.toast.ok('ადმინისტრატორი დაემატა');
      } else {
        await this.api.updateUser(id, { displayName: v.displayName.trim(), role: v.role, isActive: v.isActive });
        if (v.password) {
          await this.api.resetPassword(id, v.password);
          this.revealed.set({ email: v.email, password: v.password });
        }
        this.toast.ok('შენახულია');
      }
      this.editing.set(null);
      await this.load();
    } catch (err) {
      this.toast.error(errorMessage(err));
    } finally {
      this.saving.set(false);
    }
  }

  newPassword(): void {
    this.form.controls.password.setValue(generatePassword());
    this.form.controls.password.markAsDirty();
  }

  async unlock(u: AdminUser): Promise<void> {
    try {
      await this.api.unlockUser(u.id);
      this.toast.ok('განიბლოკა');
      await this.load();
    } catch (err) {
      this.toast.error(errorMessage(err));
    }
  }

  async remove(u: AdminUser): Promise<void> {
    if (!confirm(`წავშალოთ ${u.displayName} (${u.email})?\nუმჯობესია უბრალოდ გამორთოთ — ისტორიაში სახელი დარჩება.`)) return;
    try {
      await this.api.removeUser(u.id);
      this.toast.ok('წაიშალა');
      if (this.editing() === u.id) this.editing.set(null);
      await this.load();
    } catch (err) {
      this.toast.error(errorMessage(err));
    }
  }

  async copy(text: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(text);
      this.toast.ok('დაკოპირდა');
    } catch {
      this.toast.error('ვერ დაკოპირდა — მონიშნეთ და დააკოპირეთ ხელით.');
    }
  }
}
