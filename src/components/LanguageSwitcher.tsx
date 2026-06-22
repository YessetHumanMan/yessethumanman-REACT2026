'use client';

import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '../i18n/navigation';
import type { Locale } from '../i18n/routing';

export function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations('language');

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    router.replace(pathname, { locale: event.target.value as Locale });
  };

  return (
    <label className="theme-control">
      {t('label')}
      <select value={locale} onChange={handleChange}>
        <option value="en">{t('en')}</option>
        <option value="ru">{t('ru')}</option>
      </select>
    </label>
  );
}
