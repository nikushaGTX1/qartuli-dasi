import { Component, OnInit, inject, signal } from '@angular/core';
import { AdminApi, errorMessage } from '../core/admin-api';
import { AuthService } from '../core/auth.service';
import { Dashboard as Stats } from '../core/models';

@Component({
  selector: 'adm-dashboard',
  templateUrl: './dashboard.html',
  standalone: false,
})
export class Dashboard implements OnInit {
  private readonly api = inject(AdminApi);
  readonly auth = inject(AuthService);

  readonly stats = signal<Stats | null>(null);
  readonly error = signal('');

  async ngOnInit(): Promise<void> {
    try {
      this.stats.set(await this.api.dashboard());
    } catch (err) {
      this.error.set(errorMessage(err));
    }
  }
}
