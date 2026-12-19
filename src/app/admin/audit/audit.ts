import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { AdminApi, errorMessage } from '../core/admin-api';
import { AuditEntry } from '../core/models';
import { formatDate } from '../shared/forms';

const ACTIONS: Record<string, string> = {
  create: 'დაამატა',
  update: 'შეცვალა',
  delete: 'წაშალა',
  upload: 'ატვირთა',
  login: 'შევიდა',
  'login-failed': 'შესვლა ვერ მოხერხდა',
  lockout: 'ანგარიში დაიბლოკა',
  unlock: 'განბლოკა',
  'change-password': 'შეცვალა პაროლი',
  'reset-password': 'შეცვალა პაროლი',
  reset: 'დააბრუნა საწყისი',
};

const ENTITIES: Record<string, string> = {
  news: 'სიახლე',
  video: 'ვიდეო',
  photo: 'ფოტო',
  team: 'გუნდის წევრი',
  region: 'რეგიონი',
  text: 'ტექსტი',
  settings: 'პარამეტრები',
  image: 'სურათი',
  user: 'ადმინისტრატორი',
  submission: 'განაცხადი',
  auth: '',
};

@Component({
  selector: 'adm-audit',
  templateUrl: './audit.html',
  standalone: false,
})
export class Audit implements OnInit {
  private readonly api = inject(AdminApi);

  readonly entries = signal<AuditEntry[] | null>(null);
  readonly error = signal('');
  readonly query = signal('');
  readonly onlySecurity = signal(false);
  readonly formatDate = formatDate;

  readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    return (this.entries() ?? []).filter(
      (e) =>
        (!this.onlySecurity() || this.isSecurity(e)) &&
        (!q || [e.userEmail, e.details, e.entity, e.action, e.ip].some((t) => t?.toLowerCase().includes(q))),
    );
  });

  async ngOnInit(): Promise<void> {
    try {
      this.entries.set(await this.api.audit(1000));
    } catch (err) {
      this.error.set(errorMessage(err));
    }
  }

  action(e: AuditEntry): string {
    return ACTIONS[e.action] ?? e.action;
  }

  entity(e: AuditEntry): string {
    return ENTITIES[e.entity] ?? e.entity;
  }

  isSecurity(e: AuditEntry): boolean {
    return ['login', 'login-failed', 'lockout', 'unlock', 'change-password', 'reset-password'].includes(e.action) || e.entity === 'user';
  }

  isBad(e: AuditEntry): boolean {
    return e.action === 'login-failed' || e.action === 'lockout';
  }
}
