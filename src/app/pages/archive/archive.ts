import { Component, DOCUMENT, ElementRef, HostListener, OnDestroy, afterNextRender, computed, inject, Injector, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ARCHIVE, VideoKind, youtubeId } from '../../core/archive';
import { I18n, loc } from '../../core/i18n/i18n.service';

interface VideoCard {
  title: string;
  show: string;
  channel: string;
  date: string;
  kind: VideoKind;
  id: string | null;
  thumb: string;
}

const PAGE_SIZE = 9;

@Component({
  selector: 'app-archive',
  templateUrl: './archive.html',
  styleUrl: './archive.css',
  standalone: false,
})
export class Archive implements OnDestroy {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly doc = inject(DOCUMENT);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly injector = inject(Injector);
  private lastFocused: HTMLElement | null = null;

  private readonly i18n = inject(I18n);
  readonly t = this.i18n.dict;
  readonly kinds: VideoKind[] = ['interview', 'debate', 'speech', 'report'];
  readonly active = signal<VideoKind | null>(null);
  readonly shown = signal(PAGE_SIZE);

  private readonly cards = computed<VideoCard[]>(() => {
    const lang = this.i18n.lang();
    return ARCHIVE.map((v) => {
      const id = youtubeId(v.youtube);
      return {
        title: loc(v.title, lang),
        show: loc(v.show, lang),
        channel: loc(v.channel, lang),
        date: loc(v.date, lang),
        kind: v.kind,
        id,
        thumb: id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : 'images/video-placeholder.svg',
      };
    });
  });

  readonly filtered = computed(() => {
    const k = this.active();
    const cards = this.cards();
    return k ? cards.filter((c) => c.kind === k) : cards;
  });
  readonly visible = computed(() => this.filtered().slice(0, this.shown()));
  readonly hasMore = computed(() => this.filtered().length > this.shown());

  /** Video open in the player window. */
  readonly playing = signal<VideoCard | null>(null);
  readonly playerUrl = computed<SafeResourceUrl | null>(() => {
    const id = this.playing()?.id;
    // id is validated to exactly 11 safe characters by youtubeId()
    return id
      ? this.sanitizer.bypassSecurityTrustResourceUrl(
          `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
        )
      : null;
  });

  select(k: VideoKind | null): void {
    this.active.set(k);
    this.shown.set(PAGE_SIZE);
  }

  more(): void {
    this.shown.update((n) => n + PAGE_SIZE);
  }

  open(v: VideoCard): void {
    this.lastFocused = this.doc.activeElement as HTMLElement | null;
    this.playing.set(v);
    this.doc.body.classList.add('menu-open');
    // move keyboard focus into the player window
    afterNextRender(() => this.host.nativeElement.querySelector('.player .close')?.focus(), { injector: this.injector });
  }

  @HostListener('document:keydown.escape')
  close(): void {
    if (!this.playing()) return;
    this.playing.set(null);
    this.doc.body.classList.remove('menu-open');
    this.lastFocused?.focus();
  }

  ngOnDestroy(): void {
    this.doc.body.classList.remove('menu-open');
  }
}
