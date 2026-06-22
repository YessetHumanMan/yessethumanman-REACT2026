import { getLocale } from 'next-intl/server';
import { NotFoundContent } from '../../content/NotFoundContent';

export default async function NotFoundPage() {
  const locale = await getLocale();

  return (
    <main className="app">
      <NotFoundContent locale={locale} />
    </main>
  );
}
