import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, Validators } from '@angular/forms';
import { Video, VIDEO_KINDS, VideoKind, emptyL10n } from '../core/models';
import { CrudPage } from '../shared/crud-page';
import { formatDate, l10nGroup, l10nValue, today, youtubeId } from '../shared/forms';

@Component({
  selector: 'adm-videos',
  templateUrl: './videos.html',
  standalone: false,
})
export class Videos extends CrudPage<'videos'> {
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly collection = 'videos' as const;
  readonly kinds = VIDEO_KINDS;
  readonly formatDate = formatDate;
  readonly youtubeId = youtubeId;

  readonly form = this.fb.group({
    youtubeUrl: this.fb.control('', [Validators.required, (c) => (youtubeId(c.value) ? null : { youtube: true })]),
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

  /** The API expects null rather than an empty date. */
  override async save(): Promise<void> {
    const c = this.form.controls.airedOn;
    if (!c.value) c.setValue(null as unknown as string);
    await super.save();
  }
}
