import { getTranslations } from 'next-intl/server';
import { Link } from '../i18n/navigation';

type AboutContentProps = {
  locale: string;
};

export async function AboutContent({ locale }: AboutContentProps) {
  const t = await getTranslations({ locale, namespace: 'about' });

  return (
    <section className="search-section">
      <Link href={{ pathname: '/', query: { page: 1 } }}>{t('back')}</Link>
      <h1>{t('title')}</h1>
      <p>{t('author')}</p>
      <p>{t('course')}</p>
      <p>{t('description')}</p>
    </section>
  );
}
