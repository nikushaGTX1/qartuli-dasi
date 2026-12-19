import { FormControl, FormGroup, NonNullableFormBuilder, Validators } from '@angular/forms';
import { L10n } from '../core/models';

export type L10nGroup = FormGroup<{ ka: FormControl<string>; en: FormControl<string>; ru: FormControl<string> }>;

/** A ka/en/ru group; Georgian is required when `required` is set. */
export function l10nGroup(fb: NonNullableFormBuilder, required = false, maxLength = 300): L10nGroup {
  return fb.group({
    ka: fb.control('', required ? [Validators.required, Validators.maxLength(maxLength)] : [Validators.maxLength(maxLength)]),
    en: fb.control('', [Validators.maxLength(maxLength)]),
    ru: fb.control('', [Validators.maxLength(maxLength)]),
  });
}

export const l10nValue = (v: Partial<L10n> | null | undefined): L10n => ({
  ka: v?.ka ?? '',
  en: v?.en ?? '',
  ru: v?.ru ?? '',
});

/** Today as yyyy-mm-dd in local time (for <input type="date">). */
export function today(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

const MONTHS = ['იან', 'თებ', 'მარ', 'აპრ', 'მაი', 'ივნ', 'ივლ', 'აგვ', 'სექ', 'ოქტ', 'ნოე', 'დეკ'];

/** 2026-12-19 or an ISO timestamp → "19 დეკ 2026" (+ time when withTime). */
export function formatDate(value: string | null | undefined, withTime = false): string {
  if (!value) return '—';
  const d = /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(`${value}T00:00:00`) : new Date(value);
  if (isNaN(d.getTime())) return value;
  const date = `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
  if (!withTime) return date;
  const p = (n: number) => String(n).padStart(2, '0');
  return `${date}, ${p(d.getHours())}:${p(d.getMinutes())}`;
}

/** Extracts the 11-character id from any common YouTube link. */
export function youtubeId(url: string | null | undefined): string | null {
  if (!url) return null;
  const m = url.match(/(?:youtu\.be\/|v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : /^[A-Za-z0-9_-]{11}$/.test(url.trim()) ? url.trim() : null;
}
