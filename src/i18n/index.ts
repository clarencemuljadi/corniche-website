import id, { type Copy, type PhotoKey } from './id';
import en from './en';

export const locales = ['id', 'en'] as const;
export type Locale = (typeof locales)[number];
export type { Copy, PhotoKey };

export const copy: Record<Locale, Copy> = { id, en };

/** Full language names are always written in their own language. */
export const languageNames: Record<Locale, { name: string; tag: string }> = {
  id: { name: 'Bahasa Indonesia', tag: 'id-ID' },
  en: { name: 'English (US)', tag: 'en-US' },
};

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Address of the page in each language. */
export const localePath: Record<Locale, string> = {
  id: `${base}/`,
  en: `${base}/en/`,
};

/** Address of a file in the public folder. */
export const publicPath = (file: string) => `${base}/${file}`;
