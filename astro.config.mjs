// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://kryptopass.org',
	// Astro 7 drops the line breaks between inline elements, and with them the
	// spaces between words and links.
	compressHTML: true,
	i18n: {
		defaultLocale: 'es',
		locales: ['es', 'en'],
		routing: { prefixDefaultLocale: false },
	},
});
