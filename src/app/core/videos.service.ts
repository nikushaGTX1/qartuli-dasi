import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { api } from './api';
import { ARCHIVE, VideoKind, isVideoFile, youtubeId } from './archive';
import { I18n, loc } from './i18n/i18n.service';
import { formatDay } from './news.service';
import { L10n, pick } from './site-content.service';

interface ApiVideo {
  id: number;
  kind: VideoKind;
  youtubeUrl: string;
  title: L10n;
  show: L10n;
  channel: L10n;
  airedOn: string | null;
}

export interface VideoCard {
  title: string;
  show: string;
  channel: string;
  date: string;
  /** "channel · show", leaving out whichever is empty. */
  source: string;
  kind: VideoKind;
  /** YouTube id, or null for an uploaded file or a placeholder without a video. */
  id: string | null;
  /** Address of an uploaded video file, or null. */
  file: string | null;
  thumb: string;
}

/** TV appearances added in the admin panel; the built-in placeholders when the API is unreachable. */
@Injectable({ providedIn: 'root' })
export class VideosService {
  private readonly i18n = inject(I18n);
  private readonly source = signal<ApiVideo[] | null | 'offline'>(null);

  readonly loading = computed(() => this.source() === null);

  readonly cards = computed<VideoCard[]>(() => {
    const lang = this.i18n.lang();
    const src = this.source();
    if (src === 'offline') {
      return ARCHIVE.map((v) => card(v.youtube, v.kind, loc(v.title, lang), loc(v.show, lang), loc(v.channel, lang), loc(v.date, lang)));
    }
    return (src ?? []).map((v) =>
      card(v.youtubeUrl, v.kind, pick(v.title, lang), pick(v.show, lang), pick(v.channel, lang), formatDay(v.airedOn, lang)),
    );
  });

  constructor() {
    inject(HttpClient)
      .get<ApiVideo[]>(api('/api/public/videos'))
      .subscribe({
        next: (list) => this.source.set(list),
        error: () => this.source.set('offline'),
      });
  }
}

function card(url: string, kind: VideoKind, title: string, show: string, channel: string, date: string): VideoCard {
  const file = isVideoFile(url) ? url : null;
  const id = file ? null : youtubeId(url);
  return {
    title,
    show,
    channel,
    date,
    source: [channel, show].filter((x) => x.trim()).join(' · '),
    kind,
    id,
    file,
    thumb: id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : 'images/video-placeholder.svg',
  };
}
