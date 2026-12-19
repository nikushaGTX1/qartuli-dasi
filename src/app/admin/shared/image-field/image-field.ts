import { Component, inject, input, signal } from '@angular/core';
import { FormControl } from '@angular/forms';
import { assetUrl } from '../../../core/api';
import { AdminApi, errorMessage } from '../../core/admin-api';
import { ToastService } from '../../core/toast.service';

/**
 * Picks an image from the computer and uploads it. The API checks that it is a real image,
 * removes location and camera data, resizes it and stores a WebP copy plus a thumbnail.
 */
@Component({
  selector: 'adm-image-field',
  templateUrl: './image-field.html',
  standalone: false,
})
export class ImageField {
  private readonly api = inject(AdminApi);
  private readonly toast = inject(ToastService);

  readonly control = input.required<FormControl<string | null>>();
  /** Optional: receives the small thumbnail address. */
  readonly thumbControl = input<FormControl<string | null> | null>(null);
  readonly label = input('სურათი');
  readonly hint = input('JPG, PNG, WebP ან GIF, მაქსიმუმ 10 MB.');
  readonly round = input(false);

  readonly assetUrl = assetUrl;
  readonly uploading = signal(false);
  readonly dragOver = signal(false);

  private static nextId = 0;
  readonly id = `img-${ImageField.nextId++}`;

  onPick(event: Event): void {
    const inputEl = event.target as HTMLInputElement;
    const file = inputEl.files?.[0];
    inputEl.value = '';
    if (file) this.upload(file);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.dragOver.set(false);
    const file = event.dataTransfer?.files?.[0];
    if (file) this.upload(file);
  }

  clear(): void {
    this.control().setValue(null);
    this.control().markAsDirty();
    this.thumbControl()?.setValue(null);
  }

  private upload(file: File): void {
    if (!/^image\/(jpeg|png|webp|gif)$/.test(file.type)) {
      this.toast.error('ეს ფაილი სურათი არ არის (საჭიროა JPG, PNG, WebP ან GIF).');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      this.toast.error('სურათი 10 MB-ზე დიდია.');
      return;
    }
    this.uploading.set(true);
    this.api.upload(file).subscribe({
      next: (img) => {
        this.control().setValue(img.url);
        this.control().markAsDirty();
        this.thumbControl()?.setValue(img.thumbUrl);
        this.uploading.set(false);
      },
      error: (err) => {
        this.uploading.set(false);
        this.toast.error(errorMessage(err));
      },
    });
  }
}
