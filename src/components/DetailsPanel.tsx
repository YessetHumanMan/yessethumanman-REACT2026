import { useQueryClient } from '@tanstack/react-query';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  charactersQueryKeys,
  useCharacterDetailsQuery,
} from '../query/charactersQueries';
import { Spinner } from './Spinner';

export function DetailsPanel() {
  const { detailsId } = useParams();
  const [searchParams] = useSearchParams();
  const queryClient = useQueryClient();
  const page = searchParams.get('page') ?? '1';
  const detailsQuery = useCharacterDetailsQuery(detailsId);
  const details = detailsQuery.data;
  const isLoading = detailsQuery.isPending;
  const errorMessage = detailsQuery.error ? detailsQuery.error.message : '';

  const handleRefresh = () => {
    if (!detailsId) {
      return;
    }

    void queryClient.invalidateQueries({
      queryKey: charactersQueryKeys.details(detailsId),
    });
  };

  return (
    <aside className="details-panel" aria-label="Character details">
      <div className="details-actions">
        <Link className="close-details" to={`/?page=${page}`}>
          Close
        </Link>
        <button
          type="button"
          className="refresh-button"
          onClick={handleRefresh}
          disabled={detailsQuery.isFetching}
        >
          {detailsQuery.isFetching ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>
      {isLoading && (
        <div className="results-message">
          <Spinner />
          <p>Loading details...</p>
        </div>
      )}
      {errorMessage && <div className="error-message">{errorMessage}</div>}
      {details && (
        <div className="details-content">
          <img src={details.image} alt={details.name} />
          <h2>{details.name}</h2>
          <p>{details.description}</p>
          <dl>
            <dt>Status</dt>
            <dd>{details.status}</dd>
            <dt>Species</dt>
            <dd>{details.species}</dd>
            <dt>Gender</dt>
            <dd>{details.gender}</dd>
            <dt>Origin</dt>
            <dd>{details.origin}</dd>
            <dt>Location</dt>
            <dd>{details.location}</dd>
          </dl>
        </div>
      )}
    </aside>
  );
}
