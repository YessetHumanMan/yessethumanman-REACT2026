import { getTranslations } from 'next-intl/server';
import { Link } from '../i18n/navigation';

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  query: string;
  detailsId?: string;
  locale: string;
};

export async function Pagination({
  currentPage,
  totalPages,
  query,
  detailsId,
  locale,
}: PaginationProps) {
  const t = await getTranslations({ locale, namespace: 'results' });

  if (totalPages < 2) {
    return null;
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const getQuery = (page: number) => ({
    page,
    ...(query ? { query } : {}),
    ...(detailsId ? { detailsId } : {}),
  });

  return (
    <nav className="pagination" aria-label="Pagination">
      {currentPage === 1 ? (
        <span className="pagination-disabled">{t('previous')}</span>
      ) : (
        <Link href={{ pathname: '/', query: getQuery(currentPage - 1) }}>{t('previous')}</Link>
      )}
      {pages.map((page) => (
        <Link
          key={page}
          href={{ pathname: '/', query: getQuery(page) }}
          aria-current={page === currentPage ? 'page' : undefined}
          className={page === currentPage ? 'active-page' : undefined}
        >
          {page}
        </Link>
      ))}
      {currentPage === totalPages ? (
        <span className="pagination-disabled">{t('next')}</span>
      ) : (
        <Link href={{ pathname: '/', query: getQuery(currentPage + 1) }}>{t('next')}</Link>
      )}
    </nav>
  );
}
