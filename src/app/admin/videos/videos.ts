import { HttpEventType } from '@angular/common/http';
import { Component, OnDestroy, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { isVideoFile } from '../../core/archive';
import { errorMessage } from '../core/admin-api';
import { Video, VIDEO_KINDS, VideoKind, emptyL10n } from '../core/models';
import { CrudPage } from '../shared/crud-page';
import { formatDate, l10nGroup, l10nValue, today, youtubeId } from '../shared/forms';

const MAX_VIDEO_MB = 300;

@Component({
  selector: 'adm-videos',
  templateUrl: './videos.html',
  standalone: false,
})
export class Videos extends CrudPage<'videos'> implements OnDestroy {
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly collection = 'videos' as const;
  readonly kinds = VIDEO_KINDS;
  readonly formatDate = formatDate;
  readonly youtubeId = youtubeId;
  readonly isVideoFile = isVideoFile;

  /** Upload progress in percent; null when nothing is being uploaded. */
  readonly progress = signal<number | null>(null);
  readonly dragOver = signal(false);
  private uploadSub: Subscription | null = null;

  readonly form = this.fb.group({
    youtubeUrl: this.fb.control('', [Validators.required, (c) => (isVideoFile(c.value) || youtubeId(c.value) ? null : { youtube: true })]),
    kind: this.fb.control<VideoKind>('interview'),
    title: l10nGroup(this.fb, true, 300),
    show: l10nGroup(this.fb, false, 200),
    channel: l10nGroup(this.fb, false, 100),
    airedOn: this.fb.control<string>(''),
    isPublished: this.fb.control(true),
    sortOrder: this.fb.control(0),
  });

  protected describe = (v: Video) => v.title.ka;
  protected blank = () => ({
    youtubeUrl: '',
    kind: 'interview',
    title: emptyL10n(),
    show: emptyL10n(),
    channel: emptyL10n(),
    airedOn: today(),
    isPublished: true,
    sortOrder: 0,
  });
  protected toForm = (v: Video) => ({
    youtubeUrl: v.youtubeUrl,
    kind: v.kind,
    title: l10nValue(v.title),
    show: l10nValue(v.show),
    channel: l10nValue(v.channel),
    airedOn: v.airedOn ?? '',
    isPublished: v.isPublished,
    sortOrder: v.sortOrder,
  });
  protected override sort = (list: Video[]) =>
    [...list].sort((a, b) => (b.airedOn ?? '').localeCompare(a.airedOn ?? '') || b.id - a.id);

  kindLabel(k: VideoKind): string {
    return this.kinds.find((x) => x.value === k)?.label ?? k;
  }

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
    if (file && this.progress() === null) this.upload(file);
  }

  clearVideo(): void {
    this.form.controls.youtubeUrl.reset('');
    this.form.markAsDirty();
  }

  cancelUpload(): void {
    this.uploadSub?.unsubscribe();
    this.uploadSub = null;
    this.progress.set(null);
  }

  private upload(file: File): void {
    if (!/\.(mp4|m4v|mov|webm)$/i.test(file.name)) {
      this.toast.error('საჭიროა MP4, MOV ან WebM ვიდეო.');
      return;
    }
    if (file.size > MAX_VIDEO_MB * 1024 * 1024) {
      this.toast.error(`ვიდეო ${MAX_VIDEO_MB} MB-ზე დიდია. ატვირთეთ YouTube-ზე და ჩასვით ბმული.`);
      return;
    }
    const url = this.form.controls.youtubeUrl;
    this.form.markAsDirty(); // closing the panel now asks for confirmation
    this.progress.set(0);
    this.uploadSub = this.api.uploadVideo(file).subscribe({
      next: (e) => {
        if (e.type === HttpEventType.UploadProgress) {
          this.progress.set(Math.floor((100 * e.loaded) / (e.total || file.size)));
        } else if (e.type === HttpEventType.Response) {
          url.setValue(e.body!.url);
          this.progress.set(null);
        }
      },
      error: (err) => {
        this.progress.set(null);
        this.toast.error(errorMessage(err));
      },
    });
  }

  // Leaving the record stops its upload, so the file can't land in another one.
  // The form is pristine only when the person agreed to leave.
  override openNew(): void {
    super.openNew();
    if (this.form.pristine) this.cancelUpload();
  }
  override open(item: Video): void {
    super.open(item);
    if (this.form.pristine) this.cancelUpload();
  }
  override close(): void {
    super.close();
    if (this.form.pristine) this.cancelUpload();
  }
  ngOnDestroy(): void {
    this.cancelUpload();
  }

  /** The API expects null rather than an empty date. */
  override async save(): Promise<void> {
    const c = this.form.controls.airedOn;
    if (!c.value) c.setValue(null as unknown as string);
    await super.save();
  }
}
