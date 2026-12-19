import { Component, OnInit, inject, signal } from '@angular/core';
import { AbstractControl, NonNullableFormBuilder, ValidationErrors, Validators } from '@angular/forms';
import { AdminApi, errorMessage } from '../core/admin-api';
import { ToastService } from '../core/toast.service';

const url = (c: AbstractControl): ValidationErrors | null =>
  !c.value || /^https:\/\/[^\s]+$/i.test(c.value) ? null : { url: true };

@Component({
  selector: 'adm-settings',
  templateUrl: './settings.html',
  standalone: false,
})
export class Settings implements OnInit {
  private readonly api = inject(AdminApi);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(NonNullableFormBuilder);

  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly error = signal('');

  readonly form = this.fb.group({
    phone: ['', [Validators.required, Validators.maxLength(50)]],
    email: ['', [Validators.email, Validators.maxLength(200)]],
    mapQuery: ['', [Validators.maxLength(300)]],
    facebook: ['', [url]],
    instagram: ['', [url]],
    youtube: ['', [url]],
    tiktok: ['', [url]],
  });

  readonly socials = [
    { key: 'facebook', name: 'Facebook', example: 'https://www.facebook.com/kartulidasi' },
    { key: 'instagram', name: 'Instagram', example: 'https://www.instagram.com/kartulidasi' },
    { key: 'youtube', name: 'YouTube', example: 'https://www.youtube.com/@kartulidasi' },
    { key: 'tiktok', name: 'TikTok', example: 'https://www.tiktok.com/@kartulidasi' },
  ] as const;

  async ngOnInit(): Promise<void> {
    try {
      const s = await this.api.settings();
      this.form.patchValue(s);
    } catch (err) {
      this.error.set(errorMessage(err));
    }
    this.loading.set(false);
  }

  mapPreview(): string {
    const q = this.form.controls.mapQuery.value;
    return q ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q) : '';
  }

  async save(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      this.toast.error('შეამოწმეთ წითლად მონიშნული ველები.');
      return;
    }
    this.saving.set(true);
    try {
      const v = this.form.getRawValue();
      await this.api.saveSettings({ ...v, email: v.email.trim() });
      this.form.markAsPristine();
      this.toast.ok('შენახულია — საიტზე ერთ წუთში გამოჩნდება');
    } catch (err) {
      this.toast.error(errorMessage(err));
    } finally {
      this.saving.set(false);
    }
  }

  canLeave(): boolean {
    return !this.form.dirty || confirm('შეუნახავი ცვლილებები დაიკარგება. გავიდეთ?');
  }
}
