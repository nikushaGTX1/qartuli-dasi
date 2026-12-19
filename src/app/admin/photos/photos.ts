import { Component, inject } from '@angular/core';
import { FormControl, NonNullableFormBuilder, Validators } from '@angular/forms';
import { Photo, emptyL10n } from '../core/models';
import { CrudPage } from '../shared/crud-page';
import { formatDate, l10nGroup, l10nValue } from '../shared/forms';

@Component({
  selector: 'adm-photos',
  templateUrl: './photos.html',
  standalone: false,
})
export class Photos extends CrudPage<'photos'> {
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly collection = 'photos' as const;
  readonly formatDate = formatDate;

  readonly form = this.fb.group({
    imageUrl: new FormControl<string | null>(null, Validators.required),
    thumbUrl: new FormControl<string | null>(null),
    caption: l10nGroup(this.fb, false, 300),
    takenOn: new FormControl<string | null>(null),
    isPublished: this.fb.control(true),
    sortOrder: this.fb.control(0),
  });

  protected describe = (p: Photo) => p.caption.ka || 'ფოტო';
  protected blank = () => ({
    imageUrl: null,
    thumbUrl: null,
    caption: emptyL10n(),
    takenOn: null,
    isPublished: true,
    sortOrder: 0,
  });
  protected toForm = (p: Photo) => ({
    imageUrl: p.imageUrl,
    thumbUrl: p.thumbUrl,
    caption: l10nValue(p.caption),
    takenOn: p.takenOn,
    isPublished: p.isPublished,
    sortOrder: p.sortOrder,
  });
  protected override sort = (list: Photo[]) => [...list].sort((a, b) => a.sortOrder - b.sortOrder || b.id - a.id);

  override async save(): Promise<void> {
    const c = this.form.controls.takenOn;
    if (!c.value) c.setValue(null);
    await super.save();
  }
}
