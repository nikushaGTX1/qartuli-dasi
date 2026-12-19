import { Component, inject } from '@angular/core';
import { FormControl, NonNullableFormBuilder } from '@angular/forms';
import { assetUrl } from '../../core/api';
import { TeamMember, emptyL10n } from '../core/models';
import { CrudPage } from '../shared/crud-page';
import { l10nGroup, l10nValue } from '../shared/forms';

@Component({
  selector: 'adm-team',
  templateUrl: './team.html',
  standalone: false,
})
export class Team extends CrudPage<'team'> {
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly collection = 'team' as const;

  readonly form = this.fb.group({
    name: l10nGroup(this.fb, true, 150),
    position: l10nGroup(this.fb, false, 200),
    bio: l10nGroup(this.fb, false, 10_000),
    photoUrl: new FormControl<string | null>(null),
    isChairman: this.fb.control(false),
    isPublished: this.fb.control(true),
    sortOrder: this.fb.control(0),
  });

  protected describe = (m: TeamMember) => m.name.ka;
  protected blank = () => ({
    name: emptyL10n(),
    position: emptyL10n(),
    bio: emptyL10n(),
    photoUrl: null,
    isChairman: false,
    isPublished: true,
    sortOrder: (this.items()?.length ?? 0) + 1,
  });
  protected toForm = (m: TeamMember) => ({
    name: l10nValue(m.name),
    position: l10nValue(m.position),
    bio: l10nValue(m.bio),
    photoUrl: m.photoUrl,
    isChairman: m.isChairman,
    isPublished: m.isPublished,
    sortOrder: m.sortOrder,
  });
  protected override sort = (list: TeamMember[]) =>
    [...list].sort((a, b) => Number(b.isChairman) - Number(a.isChairman) || a.sortOrder - b.sortOrder || a.id - b.id);

  readonly src = assetUrl;

  override async remove(m: TeamMember): Promise<void> {
    if (m.isChairman && !confirm('ეს თავმჯდომარეა. წაშლის შემდეგ მთავარ გვერდზე ლიდერის ბლოკი ცარიელი დარჩება.')) return;
    await super.remove(m);
  }
}
