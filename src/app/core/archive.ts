import { Localized } from './i18n/i18n.service';

export type VideoKind = 'interview' | 'debate' | 'speech' | 'report';

export interface ArchiveVideo {
  /** Plain text, or { ka: '…', en: '…', ru: '…' } for a different text per language. */
  title: Localized;
  /** TV show name, e.g. „ღამის კურიერი" */
  show: Localized;
  /** TV channel, e.g. „იმედი" */
  channel: Localized;
  date: Localized;
  kind: VideoKind;
  /**
   * YouTube link or video ID, e.g. 'https://www.youtube.com/watch?v=XXXXXXXXXXX'
   * or 'https://youtu.be/XXXXXXXXXXX'. Leave empty until the video is ready.
   */
  youtube: string;
}

// Placeholder texts in all three languages — delete once real videos are added.
const P = {
  title: { ka: '[ვიდეოს სათაური]', en: '[Video title]', ru: '[Название видео]' },
  show: { ka: '[გადაცემა]', en: '[TV show]', ru: '[Передача]' },
  channel: { ka: '[არხი]', en: '[Channel]', ru: '[Канал]' },
  date: { ka: '[თარიღი]', en: '[Date]', ru: '[Дата]' },
};
const placeholder = (kind: VideoKind): ArchiveVideo => ({ ...P, kind, youtube: '' });

/**
 * TV appearances archive — the newest first.
 * Example of a real entry:
 * {
 *   title: { ka: 'ინტერვიუ ეკონომიკაზე', en: 'Interview on the economy', ru: 'Интервью об экономике' },
 *   show: 'ღამის კურიერი', channel: 'იმედი',
 *   date: { ka: '12 დეკემბერი, 2026', en: '12 December 2026', ru: '12 декабря 2026' },
 *   kind: 'interview', youtube: 'https://www.youtube.com/watch?v=XXXXXXXXXXX',
 * },
 */
export const ARCHIVE: ArchiveVideo[] = [
  placeholder('interview'),
  placeholder('debate'),
  placeholder('speech'),
  placeholder('interview'),
  placeholder('report'),
  placeholder('interview'),
  placeholder('debate'),
  placeholder('speech'),
  placeholder('interview'),
];

/** Pulls the 11-character video ID out of any YouTube link (or returns the ID itself). */
export function youtubeId(value: string): string | null {
  const v = value.trim();
  if (/^[\w-]{11}$/.test(v)) return v;
  const m = v.match(/(?:youtu\.be\/|v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/);
  return m ? m[1] : null;
}
