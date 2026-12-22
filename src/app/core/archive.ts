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
  {
    title: {
      ka: 'პოლიტიკური გაერთიანება „ქართული დასის“ ოფისის პრეზენტაცია',
      en: 'Presentation of the Kartuli Dasi office',
      ru: 'Презентация офиса политического объединения «Картули Даси»',
    },
    show: '',
    channel: 'დასელები',
    date: '',
    kind: 'report',
    youtube: 'https://www.youtube.com/watch?v=dEiPZzNdr7c',
  },
  {
    title: {
      ka: 'ჯონდი ბაღათურია პოლიტიკაში დაბრუნდა',
      en: 'Jondi Bagaturia returns to politics',
      ru: 'Джонди Багатурия вернулся в политику',
    },
    show: '',
    channel: 'MULTIMEDIA GE',
    date: '',
    kind: 'report',
    youtube: 'https://www.youtube.com/watch?v=U9pT8GGKF4A',
  },
  {
    title: {
      ka: 'ჯონდი ბაღათურიას მწვავე დაპირისპირება მიხეილ სააკაშვილთან პარლამენტში',
      en: 'Jondi Bagaturia’s heated exchange with Mikheil Saakashvili in Parliament',
      ru: 'Острая полемика Джонди Багатурии с Михаилом Саакашвили в парламенте',
    },
    show: '',
    channel: 'დასელები',
    date: '',
    kind: 'debate',
    youtube: 'https://www.youtube.com/watch?v=bjd_bLfATVU',
  },
];

/** True for a video file uploaded in the admin panel (rather than a YouTube link). */
export function isVideoFile(url: string | null | undefined): url is string {
  return /^https?:\/\/[^/?#]+\/uploads\/videos\/[\w/-]+\.(mp4|webm)$/.test(url ?? '');
}

/** Pulls the 11-character video ID out of any YouTube link (or returns the ID itself). */
export function youtubeId(value: string): string | null {
  const v = value.trim();
  if (/^[\w-]{11}$/.test(v)) return v;
  const m = v.match(/(?:youtu\.be\/|v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/);
  return m ? m[1] : null;
}
