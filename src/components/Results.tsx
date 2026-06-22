import { getTranslations } from 'next-intl/server';
import type { CharacterItem } from '../types';
import { CardList } from './CardList';
import { Pagination } from './Pagination';

type ResultsProps = {
  items: CharacterItem[];
  errorMessage: string;
  currentPage: number;
  totalPages: number;
  query: string;
  detailsId?: string;
  locale: string;
};

export async function Results({
  items,
  errorMessage,
  currentPage,
  totalPages,
  query,
  detailsId,
  locale,
}: ResultsProps) {
  const t = await getTranslations({ locale, namespace: 'results' });

  if (errorMessage) {
    return <div className="error-message">{errorMessage}</div>;
  }

  if (items.length === 0) {
    return <div className="results-message">{t('noItems')}</div>;
  }

  return (
    <>
      <div className="results-toolbar">
        <a className="secondary-button" href={`/api/csv?query=${encodeURIComponent(query)}`}>
          {t('download')}
        </a>
      </div>
      <CardList items={items} page={currentPage} query={query} locale={locale} />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        query={query}
        detailsId={detailsId}
        locale={locale}
      />
    </>
  );
}
