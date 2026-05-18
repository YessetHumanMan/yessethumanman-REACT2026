import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { getCharacterDetails } from '../api/charactersApi';
import type { CharacterDetails } from '../types';
import { Spinner } from './Spinner';

export function DetailsPanel() {
  const { detailsId } = useParams();
  const [searchParams] = useSearchParams();
  const page = searchParams.get('page') ?? '1';
  const [details, setDetails] = useState<CharacterDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!detailsId) {
      return;
    }

    let isActive = true;
    queueMicrotask(() => {
      if (isActive) {
        setIsLoading(true);
        setErrorMessage('');
        setDetails(null);
      }
    });

    getCharacterDetails(detailsId)
      .then((data) => {
        if (isActive) {
          setDetails(data);
        }
      })
      .catch((error: unknown) => {
        const message =
          error instanceof Error
            ? error.message
            : 'Something went wrong. Please try again.';

        if (isActive) {
          setErrorMessage(message);
        }
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, [detailsId]);

  return (
    <aside className="details-panel" aria-label="Character details">
      <Link className="close-details" to={`/?page=${page}`}>
        Close
      </Link>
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
