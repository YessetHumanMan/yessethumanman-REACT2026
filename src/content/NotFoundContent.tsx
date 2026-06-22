import { getTranslations } from 'next-intl/server';
import { Link } from '../i18n/navigation';

type NotFoundContentProps = {
  locale: string;
};

export async function NotFoundContent({ locale }: NotFoundContentProps) {
  const t = await getTranslations({ locale, namespace: 'notFound' });

  return (
    <section className="search-section">
      <h1>{t('title')}</h1>
      <p>{t('text')}</p>
      <Link href={{ pathname: '/', query: { page: 1 } }}>{t('back')}</Link>
    </section>
  );
}
