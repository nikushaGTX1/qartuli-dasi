import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { api } from './api';
import { I18n } from './i18n/i18n.service';

/**
 * Sends the site's forms to the API. Each form has a hidden "website" field: people never
 * see or fill it, spam bots usually do, and the API quietly ignores those submissions.
 */
@Injectable({ providedIn: 'root' })
export class FormsApi {
  private readonly http = inject(HttpClient);
  private readonly i18n = inject(I18n);

  join(body: { firstName: string; lastName: string; phone: string; region: string; consent: boolean; website?: string }) {
    return this.post('/api/public/join', body);
  }

  contact(body: { name: string; email: string; subject: string; message: string; website?: string }) {
    return this.post('/api/public/contact', body);
  }

  newsletter(body: { email: string; website?: string }) {
    return this.post('/api/public/newsletter', body);
  }

  /** Message for the visitor when sending failed. */
  errorText(err: unknown): string {
    const t = this.i18n.dict().common;
    return err instanceof HttpErrorResponse && err.status === 429 ? t.tooMany : t.sendError;
  }

  private post(path: string, body: object): Promise<unknown> {
    return firstValueFrom(this.http.post(api(path), { ...body, language: this.i18n.lang() }));
  }
}
