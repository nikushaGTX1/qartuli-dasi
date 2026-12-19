import { Component, computed, inject } from '@angular/core';
import { ARCHIVE, youtubeId } from '../../../core/archive';
import { I18n, loc } from '../../../core/i18n/i18n.service';

@Component({
  selector: 'app-archive-teaser',
  templateUrl: './archive-teaser.html',
  styleUrl: './archive-teaser.css',
  standalone: false,
})
export class ArchiveTeaser {
  private readonly i18n = inject(I18n);
  readonly t = this.i18n.dict;

  readonly videos = computed(() => {
    const lang = this.i18n.lang();
    return ARCHIVE.slice(0, 3).map((v) => {
      const id = youtubeId(v.youtube);
      return {
        title: loc(v.title, lang),
        show: loc(v.show, lang),
        channel: loc(v.channel, lang),
        thumb: id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : 'images/video-placeholder.svg',
      };
    });
  });
}
