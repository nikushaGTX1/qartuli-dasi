/**
 * Helpers for editing the site's built-in texts from the admin panel.
 * A text is addressed by its path in the dictionary, e.g. "hero.title" or "program.items.2.text".
 */

export type TextOverride = { ka?: string | null; en?: string | null; ru?: string | null };

/** Every text in a dictionary as [path, value]. */
export function flattenTexts(obj: unknown, prefix = ''): [string, string][] {
  const out: [string, string][] = [];
  if (typeof obj === 'string') {
    out.push([prefix, obj]);
  } else if (Array.isArray(obj)) {
    obj.forEach((v, i) => out.push(...flattenTexts(v, prefix ? `${prefix}.${i}` : String(i))));
  } else if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) out.push(...flattenTexts(v, prefix ? `${prefix}.${k}` : k));
  }
  return out;
}

export function getText(obj: unknown, path: string): string | undefined {
  let cur: unknown = obj;
  for (const part of path.split('.')) {
    if (cur === null || typeof cur !== 'object') return undefined;
    cur = (cur as Record<string, unknown>)[part];
  }
  return typeof cur === 'string' ? cur : undefined;
}

/**
 * Returns a copy of `dict` with the overrides for `lang` applied. Only paths that already
 * exist and hold text are replaced, so a stray key can never change the dictionary's shape.
 */
export function applyOverrides<T>(dict: T, overrides: Record<string, TextOverride>, lang: 'ka' | 'en' | 'ru'): T {
  const entries = Object.entries(overrides).filter(([, o]) => typeof o?.[lang] === 'string' && o[lang]!.trim() !== '');
  if (!entries.length) return dict;
  const copy = structuredClone(dict) as unknown;
  for (const [path, o] of entries) {
    const parts = path.split('.');
    const last = parts.pop()!;
    let cur: unknown = copy;
    for (const part of parts) {
      if (cur === null || typeof cur !== 'object' || !Object.hasOwn(cur, part)) {
        cur = null;
        break;
      }
      cur = (cur as Record<string, unknown>)[part];
    }
    if (cur && typeof cur === 'object' && Object.hasOwn(cur, last) && typeof (cur as Record<string, unknown>)[last] === 'string') {
      (cur as Record<string, unknown>)[last] = o[lang];
    }
  }
  return copy as T;
}
