import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, Validators } from '@angular/forms';
import { Region, emptyL10n } from '../core/models';
import { CrudPage } from '../shared/crud-page';
import { l10nGroup, l10nValue } from '../shared/forms';

@Component({
  selector: 'adm-regions',
  templateUrl: './regions.html',
  standalone: false,
})
export class Regions extends CrudPage<'regions'> {
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly collection = 'regions' as const;

  readonly form = this.fb.group({
    name: l10nGroup(this.fb, true, 100),
    center: l10nGroup(this.fb, false, 100),
    address: l10nGroup(this.fb, false, 300),
    phone: this.fb.control('', Validators.maxLength(50)),
    sortOrder: this.fb.control(0),
  });

  protected describe = (r: Region) => r.name.ka;
  protected blank = () => ({
    name: emptyL10n(),
    center: emptyL10n(),
    address: emptyL10n(),
    phone: '',
    sortOrder: (this.items()?.length ?? 0) + 1,
  });
  protected toForm = (r: Region) => ({
    name: l10nValue(r.name),
    center: l10nValue(r.center),
    address: l10nValue(r.address),
    phone: r.phone ?? '',
    sortOrder: r.sortOrder,
  });
  protected override sort = (list: Region[]) => [...list].sort((a, b) => a.sortOrder - b.sortOrder || a.id - b.id);
}
