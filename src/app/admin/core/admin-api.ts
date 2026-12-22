import { HttpClient, HttpErrorResponse, HttpEvent } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, firstValueFrom } from 'rxjs';
import { api } from '../../core/api';
import {
  AdminUser,
  AuditEntry,
  Dashboard,
  NewsArticle,
  Photo,
  Region,
  SiteText,
  Submission,
  SubmissionType,
  TeamMember,
  UploadedImage,
  Video,
} from './models';

/** A list of records that can be created, edited and deleted in the same way. */
export type Collection = 'news' | 'videos' | 'photos' | 'team' | 'regions';

export interface CollectionTypes {
  news: NewsArticle;
  videos: Video;
  photos: Photo;
  team: TeamMember;
  regions: Region;
}

@Injectable({ providedIn: 'root' })
export class AdminApi {
  private readonly http = inject(HttpClient);

  private get<T>(path: string): Promise<T> {
    return firstValueFrom(this.http.get<T>(api(`/api/admin${path}`)));
  }
  private send<T>(method: 'POST' | 'PUT' | 'DELETE', path: string, body?: unknown): Promise<T> {
    return firstValueFrom(this.http.request<T>(method, api(`/api/admin${path}`), { body }));
  }

  dashboard = () => this.get<Dashboard>('/dashboard');

  list = <C extends Collection>(c: C) => this.get<CollectionTypes[C][]>(`/${c}`);
  one = <C extends Collection>(c: C, id: number) => this.get<CollectionTypes[C]>(`/${c}/${id}`);
  /** Creates (no id) or updates (id) a record. */
  save = <C extends Collection>(c: C, id: number | null, body: unknown) =>
    id === null
      ? this.send<CollectionTypes[C]>('POST', `/${c}`, body)
      : this.send<CollectionTypes[C]>('PUT', `/${c}/${id}`, body);
  remove = (c: Collection, id: number) => this.send<void>('DELETE', `/${c}/${id}`);

  texts = () => this.get<SiteText[]>('/texts');
  saveText = (key: string, body: { ka: string | null; en: string | null; ru: string | null }) =>
    this.send<void>('PUT', `/texts/${encodeURIComponent(key)}`, body);
  resetText = (key: string) => this.send<void>('DELETE', `/texts/${encodeURIComponent(key)}`);

  settings = () => this.get<Record<string, string>>('/settings');
  saveSettings = (body: Record<string, string>) => this.send<Record<string, string>>('PUT', '/settings', body);

  submissions = (type?: SubmissionType) => this.get<Submission[]>(type ? `/submissions?type=${type}` : '/submissions');
  markRead = (id: number, read: boolean) => this.send<void>('POST', `/submissions/${id}/read?read=${read}`);
  removeSubmission = (id: number) => this.send<void>('DELETE', `/submissions/${id}`);

  users = () => this.get<AdminUser[]>('/users');
  createUser = (body: { email: string; displayName: string; role: string; password: string }) =>
    this.send<AdminUser>('POST', '/users', body);
  updateUser = (id: number, body: { displayName: string; role: string; isActive: boolean }) =>
    this.send<AdminUser>('PUT', `/users/${id}`, body);
  resetPassword = (id: number, password: string) => this.send<void>('POST', `/users/${id}/password`, { password });
  unlockUser = (id: number) => this.send<void>('POST', `/users/${id}/unlock`);
  removeUser = (id: number) => this.send<void>('DELETE', `/users/${id}`);

  audit = (take = 300) => this.get<AuditEntry[]>(`/audit?take=${take}`);

  upload(file: File): Observable<UploadedImage> {
    const form = new FormData();
    form.append('file', file, file.name);
    return this.http.post<UploadedImage>(api('/api/admin/uploads'), form);
  }

  /** Sends the file itself (not a form) and reports progress. */
  uploadVideo(file: File): Observable<HttpEvent<{ url: string }>> {
    return this.http.post<{ url: string }>(api('/api/admin/uploads/video'), file, {
      headers: { 'Content-Type': 'application/octet-stream' },
      reportProgress: true,
      observe: 'events',
    });
  }
}

const FIELD_NAMES: Record<string, string> = {
  email: 'ელფოსტა',
  password: 'პაროლი',
  displayName: 'სახელი',
  role: 'როლი',
  title: 'სათაური',
  summary: 'მოკლე აღწერა',
  body: 'ტექსტი',
  category: 'კატეგორია',
  coverImageUrl: 'სურათი',
  youtubeUrl: 'ვიდეო',
  kind: 'ტიპი',
  imageUrl: 'სურათი',
  name: 'სახელი',
  position: 'თანამდებობა',
  file: 'ფაილი',
};

/** Turns an API error into a short Georgian message for the admin. */
export function errorMessage(err: unknown): string {
  if (!(err instanceof HttpErrorResponse)) return 'მოხდა შეცდომა.';
  switch (err.status) {
    case 0:
      return 'სერვერთან კავშირი ვერ დამყარდა. შეამოწმეთ ინტერნეტი ან სცადეთ მოგვიანებით.';
    case 401:
      return 'სესია ამოიწურა — შედით თავიდან.';
    case 403:
      return 'ამ მოქმედების უფლება არ გაქვთ.';
    case 404:
      return 'ჩანაწერი ვერ მოიძებნა (შესაძლოა უკვე წაშლილია).';
    case 413:
      return 'ფაილი ძალიან დიდია.';
    case 423:
      return 'ანგარიში დროებით დაბლოკილია რამდენიმე წარუმატებელი ცდის გამო. სცადეთ 15 წუთში.';
    case 429:
      return 'ძალიან ბევრი მცდელობა. ცოტა ხანში სცადეთ.';
  }
  const errors = err.error?.errors as Record<string, string[]> | undefined;
  if (err.status === 400 && errors) {
    return Object.entries(errors)
      .map(([field, msgs]) => {
        const base = field.split('.')[0];
        return `${FIELD_NAMES[base] ?? field}: ${msgs.join(' ')}`;
      })
      .join('\n');
  }
  if (typeof err.error?.detail === 'string') return err.error.detail;
  return `შეცდომა (${err.status}).`;
}
