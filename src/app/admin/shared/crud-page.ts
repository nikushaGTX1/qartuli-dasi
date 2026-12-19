import { Directive, OnInit, inject, signal } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { AdminApi, Collection, CollectionTypes, errorMessage } from '../core/admin-api';
import { ToastService } from '../core/toast.service';

/**
 * Shared behaviour of the list pages that edit records in a side panel
 * (videos, photos, team, regional offices).
 */
@Directive()
export abstract class CrudPage<C extends Collection> implements OnInit {
  protected readonly api = inject(AdminApi);
  protected readonly toast = inject(ToastService);

  protected abstract readonly collection: C;
  abstract readonly form: FormGroup;
  /** Name shown in the delete confirmation. */
  protected abstract readonly describe: (item: CollectionTypes[C]) => string;
  /** Form values for a new record. */
  protected abstract readonly blank: () => unknown;
  /** Form values for an existing record. */
  protected abstract readonly toForm: (item: CollectionTypes[C]) => unknown;
  /** Order of the list. */
  protected sort: (list: CollectionTypes[C][]) => CollectionTypes[C][] = (list) => list;

  readonly items = signal<CollectionTypes[C][] | null>(null);
  readonly error = signal('');
  readonly saving = signal(false);
  /** null = panel closed, 0 = new record, otherwise the id being edited. */
  readonly editing = signal<number | null>(null);

  async ngOnInit(): Promise<void> {
    try {
      this.items.set(this.sort(await this.api.list(this.collection)));
    } catch (err) {
      this.error.set(errorMessage(err));
    }
  }

  openNew(): void {
    if (!this.confirmDiscard()) return;
    this.form.reset(this.blank());
    this.editing.set(0);
  }

  open(item: CollectionTypes[C]): void {
    if (!this.confirmDiscard()) return;
    this.form.reset(this.toForm(item));
    this.editing.set((item as { id: number }).id);
  }

  close(): void {
    if (!this.confirmDiscard()) return;
    this.form.markAsPristine();
    this.editing.set(null);
  }

  async save(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      this.toast.error('შეავსეთ სავალდებულო ველები.');
      return;
    }
    const id = this.editing();
    this.saving.set(true);
    try {
      await this.api.save(this.collection, id ? id : null, this.form.getRawValue());
      // Reload: saving one record can change others (e.g. only one chairman).
      this.items.set(this.sort(await this.api.list(this.collection)));
      this.form.markAsPristine();
      this.editing.set(null);
      this.toast.ok(id ? 'ცვლილებები შენახულია' : 'დაემატა');
    } catch (err) {
      this.toast.error(errorMessage(err));
    } finally {
      this.saving.set(false);
    }
  }

  async remove(item: CollectionTypes[C]): Promise<void> {
    if (!confirm(`წავშალოთ „${this.describe(item)}"?\nამ მოქმედების დაბრუნება შეუძლებელია.`)) return;
    const id = (item as { id: number }).id;
    try {
      await this.api.remove(this.collection, id);
      this.items.update((list) => list!.filter((x) => (x as { id: number }).id !== id));
      if (this.editing() === id) {
        this.form.markAsPristine();
        this.editing.set(null);
      }
      this.toast.ok('წაიშალა');
    } catch (err) {
      this.toast.error(errorMessage(err));
    }
  }

  canLeave(): boolean {
    return this.confirmDiscard();
  }

  private confirmDiscard(): boolean {
    return this.editing() === null || !this.form.dirty || confirm('შეუნახავი ცვლილებები დაიკარგება. გავაგრძელოთ?');
  }
}
