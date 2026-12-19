import { SocialLink } from './models';

export const PARTY = {
  phone: '0322 881003',
  /** Same number in international format, for tel: links. */
  phoneHref: 'tel:+995322881003',
  email: '[info@kartulidasi.ge]',
  // address & opening hours text: core/i18n (contact.address / contact.hours)
  mapEmbed:
    'https://www.google.com/maps?q=' +
    encodeURIComponent('წყნეთის გზატკეცილი 15, თბილისი') +
    '&output=embed',
  mapLink:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('წყნეთის გზატკეცილი 15, თბილისი'),
};

/**
 * Social media pages.
 * TODO: replace each url with the party's real page.
 */
export const SOCIAL: SocialLink[] = [
  { name: 'Facebook', url: 'https://www.facebook.com/', icon: 'facebook' },
  { name: 'Instagram', url: 'https://www.instagram.com/', icon: 'instagram' },
  { name: 'YouTube', url: 'https://www.youtube.com/', icon: 'youtube' },
  { name: 'TikTok', url: 'https://www.tiktok.com/', icon: 'tiktok' },
];

/**
 * Chairman photos (in public/images). CHAIRMAN_PHOTO is the full picture for the large
 * desktop portrait; CHAIRMAN_PHOTO_FACE is a close crop of the face for the small round
 * portrait on phones. Set CHAIRMAN_PHOTO to '' to show the party logo instead.
 * All other texts (program, history, team, regions…) are in core/i18n/ka.ts, en.ts, ru.ts.
 */
export const CHAIRMAN_PHOTO = 'images/chairman.jpg';
export const CHAIRMAN_PHOTO_FACE = 'images/chairman-face.jpg';
