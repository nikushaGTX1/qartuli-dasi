import { environment } from '../../environments/environment';

/** Base address of the .NET API (no trailing slash). */
export const API_URL = environment.apiUrl.replace(/\/+$/, '');

export const api = (path: string) => `${API_URL}${path.startsWith('/') ? path : '/' + path}`;


/**
 * Image address for <img src>: full URLs (Cloudflare R2, the API's /uploads) stay as they are;
 * site files such as "images/chairman.jpg" are made root-relative so they work on every page.
 */
export function assetUrl(url: string | null | undefined): string {
  if (!url) return '';
  return /^(https?:)?\/\//.test(url) || url.startsWith('/') || url.startsWith('data:') ? url : '/' + url;
}
