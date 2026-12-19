import { Component, computed, inject } from '@angular/core';
import { I18n } from '../../../core/i18n/i18n.service';
import { VideosService } from '../../../core/videos.service';

@Component({
  selector: 'app-archive-teaser',
  templateUrl: './archive-teaser.html',
  styleUrl: './archive-teaser.css',
  standalone: false,
})
export class ArchiveTeaser {
  private readonly i18n = inject(I18n);
  readonly t = this.i18n.dict;

  private readonly videoList = inject(VideosService);
  readonly videos = computed(() => this.videoList.cards().slice(0, 3));
}
