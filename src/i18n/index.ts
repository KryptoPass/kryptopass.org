import en from './en';
import es from './es';

export const languages = { es: 'Español', en: 'English' } as const;
export const defaultLang = 'es';
export type Lang = keyof typeof languages;

const translations = { es, en };

export function useTranslations(lang: Lang) {
	return translations[lang];
}

export function otherLang(lang: Lang): Lang {
	return lang === 'es' ? 'en' : 'es';
}

/** Path of the same page in `lang`, for the language switcher and hreflang links. */
export function switchLocalePath(pathname: string, lang: Lang): string {
	const base = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
	if (lang === 'en') {
		return base === '/' ? '/en/' : `/en${base}`;
	}
	return base;
}
