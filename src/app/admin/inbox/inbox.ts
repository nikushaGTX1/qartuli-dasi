import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { AdminApi, errorMessage } from '../core/admin-api';
import { Submission, SubmissionType } from '../core/models';
import { ToastService } from '../core/toast.service';
import { formatDate } from '../shared/forms';

@Component({
  selector: 'adm-inbox',
  templateUrl: './inbox.html',
  standalone: false,
})
export class Inbox implements OnInit {
  private readonly api = inject(AdminApi);
  private readonly toast = inject(ToastService);

  readonly tab = signal<SubmissionType>('join');
  readonly items = signal<Submission[] | null>(null);
  readonly error = signal('');
  readonly openId = signal<number | null>(null);
  readonly formatDate = formatDate;

  readonly tabs: { id: SubmissionType; label: string }[] = [
    { id: 'join', label: 'გაწევრიანება' },
    { id: 'contact', label: 'წერილები' },
    { id: 'newsletter', label: 'გამომწერები' },
  ];

  readonly list = computed(() => (this.items() ?? []).filter((s) => s.type === this.tab()));
  readonly unread = computed(() => {
    const counts: Record<string, number> = {};
    for (const s of this.items() ?? []) if (!s.isRead && s.type !== 'newsletter') counts[s.type] = (counts[s.type] ?? 0) + 1;
    return counts;
  });

  async ngOnInit(): Promise<void> {
    try {
      this.items.set(await this.api.submissions());
    } catch (err) {
      this.error.set(errorMessage(err));
    }
  }

  async toggle(s: Submission): Promise<void> {
    this.openId.set(this.openId() === s.id ? null : s.id);
    if (!s.isRead && this.openId() === s.id) await this.setRead(s, true, true);
  }

  async setRead(s: Submission, read: boolean, quiet = false): Promise<void> {
    try {
      await this.api.markRead(s.id, read);
      this.items.update((l) => l!.map((x) => (x.id === s.id ? { ...x, isRead: read } : x)));
      if (!quiet) this.toast.ok(read ? 'მოინიშნა წაკითხულად' : 'მოინიშნა წაუკითხავად');
    } catch (err) {
      this.toast.error(errorMessage(err));
    }
  }

  async remove(s: Submission): Promise<void> {
    if (!confirm('წავშალოთ ეს ჩანაწერი? დაბრუნება შეუძლებელია.')) return;
    try {
      await this.api.removeSubmission(s.id);
      this.items.update((l) => l!.filter((x) => x.id !== s.id));
      this.toast.ok('წაიშალა');
    } catch (err) {
      this.toast.error(errorMessage(err));
    }
  }

  /** Downloads the current tab as a CSV file that opens in Excel. */
  exportCsv(): void {
    const rows = this.list();
    const head = ['თარიღი', 'სახელი', 'გვარი', 'ტელეფონი', 'ელფოსტა', 'რეგიონი', 'თემა', 'შეტყობინება', 'ენა'];
    const esc = (v: string | null) => {
      let s = (v ?? '').replace(/"/g, '""');
      if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // stop spreadsheet formulas
      return `"${s}"`;
    };
    const lines = rows.map((s) =>
      [formatDate(s.createdAt, true), s.firstName, s.lastName, s.phone, s.email, s.region, s.subject, s.message, s.language]
        .map(esc)
        .join(','),
    );
    const blob = new Blob(['\uFEFF' + [head.map(esc).join(','), ...lines].join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${this.tab()}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
}
