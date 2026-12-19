import { Component, OnInit, inject, input, signal } from '@angular/core';
import { FormControl, NonNullableFormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminApi, errorMessage } from '../core/admin-api';
import { NEWS_CATEGORIES, NewsCategory } from '../core/models';
import { ToastService } from '../core/toast.service';
import { l10nGroup, l10nValue, today } from '../shared/forms';

@Component({
  selector: 'adm-news-edit',
  templateUrl: './news-edit.html',
  standalone: false,
})
export class NewsEdit implements OnInit {
  private readonly api = inject(AdminApi);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);
  private readonly fb = inject(NonNullableFormBuilder);

  /** Route parameter: a number, or "new". */
  readonly id = input<string>();

  readonly categories = NEWS_CATEGORIES;
  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly error = signal('');
  readonly articleId = signal<number | null>(null);

  readonly form = this.fb.group({
    category: this.fb.control<NewsCategory>('statement', Validators.required),
    publishedOn: this.fb.control(today(), Validators.required),
    isPublished: this.fb.control(false),
    coverImageUrl: new FormControl<string | null>(null),
    title: l10nGroup(this.fb, true, 300),
    summary: l10nGroup(this.fb, false, 1000),
    body: l10nGroup(this.fb, false, 50_000),
  });

  async ngOnInit(): Promise<void> {
    const raw = this.id();
    const id = raw && raw !== 'new' ? Number(raw) : null;
    if (id !== null && Number.isInteger(id)) {
      try {
        const n = await this.api.one('news', id);
        this.articleId.set(n.id);
        this.form.setValue({
          category: n.category,
          publishedOn: n.publishedOn,
          isPublished: n.isPublished,
          coverImageUrl: n.coverImageUrl,
          title: l10nValue(n.title),
          summary: l10nValue(n.summary),
          body: l10nValue(n.body),
        });
      } catch (err) {
        this.error.set(errorMessage(err));
      }
    }
    this.loading.set(false);
  }

  async save(publish?: boolean): Promise<void> {
    if (publish !== undefined) this.form.controls.isPublished.setValue(publish);
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      this.toast.error('შეავსეთ სავალდებულო ველები (ქართული სათაური).');
      return;
    }
    this.saving.set(true);
    try {
      const saved = await this.api.save('news', this.articleId(), this.form.getRawValue());
      this.form.markAsPristine();
      this.toast.ok(saved.isPublished ? 'შენახულია და ჩანს საიტზე' : 'შენახულია როგორც მონახაზი');
      if (this.articleId() === null) {
        this.articleId.set(saved.id);
        void this.router.navigate(['/admin/news', saved.id], { replaceUrl: true });
      }
    } catch (err) {
      this.toast.error(errorMessage(err));
    } finally {
      this.saving.set(false);
    }
  }

  /** Used by the unsaved-changes guard. */
  canLeave(): boolean {
    return !this.form.dirty || confirm('შეუნახავი ცვლილებები დაიკარგება. გავიდეთ?');
  }
}
