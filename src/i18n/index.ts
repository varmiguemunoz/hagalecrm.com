import { es, type Lang, type Copy } from './es';
import { en } from './en';

export type { Lang, Copy };
export const copy: Record<Lang, Copy> = { es, en };
export const otherLang = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es');
