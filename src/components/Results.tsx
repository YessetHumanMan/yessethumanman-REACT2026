import type { CharacterItem } from '../types';
import { CardList } from './CardList';
import { Pagination } from './Pagination';
import { Spinner } from './Spinner';

type ResultsProps = {
  items: CharacterItem[];
  isLoading: boolean;
  errorMessage: string;
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  onRefresh?: () => void;
  isRefreshing?: boolean;
};

export function Results({
  items,
  isLoading,
  errorMessage,
  currentPage = 1,
  totalPages = 1,
  onPageChange = () => {},
  onRefresh = () => {},
  isRefreshing = false,
}: ResultsProps) {
  const refreshButton = (
    <div className="results-toolbar">
      <button type="button" onClick={onRefresh} disabled={isRefreshing}>
        {isRefreshing ? 'Refreshing...' : 'Refresh'}
      </button>
    </div>
  );

  if (isLoading) {
    return (
      <div className="results-message">
        <Spinner />
        <p>Loading characters...</p>
      </div>
    );
  }

  if (errorMessage) {
    return (
      <>
        {refreshButton}
        <div className="error-message">{errorMessage}</div>
      </>
    );
  }

  if (items.length === 0) {
    return (
      <>
        {refreshButton}
        <div className="results-message">No items yet.</div>
      </>
    );
  }

  return (
    <>
      {refreshButton}
      <CardList items={items} page={currentPage} />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </>
  );
}
