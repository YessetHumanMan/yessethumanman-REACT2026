import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { getCharacterDetails } from '../api/charactersApi';
import { Link } from '../i18n/navigation';
import type { CharacterDetails } from '../types';

type DetailsPanelProps = {
  id?: string;
  page: number;
  query: string;
  locale: string;
};

type DetailsState =
  | { details: CharacterDetails; errorMessage: '' }
  | { details: null; errorMessage: string };

async function loadDetails(id: string): Promise<DetailsState> {
  try {
    return { details: await getCharacterDetails(id), errorMessage: '' };
  } catch (error) {
    return {
      details: null,
      errorMessage: error instanceof Error ? error.message : 'Character details were not found.',
    };
  }
}

export async function DetailsPanel({ id, page, query, locale }: DetailsPanelProps) {
  const results = await getTranslations({ locale, namespace: 'results' });
  const detailsText = await getTranslations({ locale, namespace: 'details' });

  if (!id) {
    return (
      <aside className="details-panel" aria-label={detailsText('title')}>
        <div className="results-message">{results('emptyDetails')}</div>
      </aside>
    );
  }

  const { details, errorMessage } = await loadDetails(id);

  if (errorMessage || !details) {
    return (
      <aside className="details-panel" aria-label={detailsText('title')}>
        <div className="error-message">{errorMessage || 'Character details were not found.'}</div>
      </aside>
    );
  }

  return (
    <aside className="details-panel" aria-label={detailsText('title')}>
      <div className="details-actions">
        <Link
          className="close-details"
          href={{ pathname: '/', query: { page, ...(query ? { query } : {}) } }}
        >
          {results('close')}
        </Link>
      </div>
      <div className="details-content">
        <Image src={details.image} alt={details.name} width={260} height={260} priority />
        <h2>{details.name}</h2>
        <p>{details.description}</p>
        <dl>
          <dt>{detailsText('status')}</dt>
          <dd>{details.status}</dd>
          <dt>{detailsText('species')}</dt>
          <dd>{details.species}</dd>
          <dt>{detailsText('gender')}</dt>
          <dd>{details.gender}</dd>
          <dt>{detailsText('origin')}</dt>
          <dd>{details.origin}</dd>
          <dt>{detailsText('location')}</dt>
          <dd>{details.location}</dd>
        </dl>
      </div>
    </aside>
  );
}
