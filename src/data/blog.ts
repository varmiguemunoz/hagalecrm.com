import type { Lang } from '../i18n';

const WORDS_PER_MINUTE = 220;

export const readingMinutes = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / WORDS_PER_MINUTE));
export const formatDate = (date: Date, locale: string) => date.toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
export const blogPrefix = (lang: Lang) => (lang === 'en' ? '/en/blog' : '/blog');
