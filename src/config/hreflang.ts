export const HREFLANG_CONFIGS = {
  defaultLocale: 'fr-TN',
  locales: [
    {
      code: 'fr-TN',
      url: 'https://www.protein.tn',
      name: 'Français (Tunisie)',
    },
    {
      code: 'ar-TN',
      url: 'https://ar.protein.tn',
      name: 'العربية (تونس)',
    },
  ],
};

export const getHrefLangLinks = (path: string) => {
  return HREFLANG_CONFIGS.locales.map(locale => ({
    rel: 'alternate',
    hrefLang: locale.code,
    href: `${locale.url}${path}`,
  }));
};
