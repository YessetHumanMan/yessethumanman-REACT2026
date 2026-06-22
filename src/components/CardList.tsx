import { getTranslations } from 'next-intl/server';
import type { CharacterItem } from '../types';
import { Card } from './Card';

type CardListProps = {
  items: CharacterItem[];
  page: number;
  query: string;
  locale: string;
};

export async function CardList({ items, page, query, locale }: CardListProps) {
  const t = await getTranslations({ locale, namespace: 'results' });

  return (
    <div className="card-list">
      {items.map((item) => (
        <Card
          key={item.id}
          item={item}
          page={page}
          query={query}
          selectLabel={t('select')}
        />
      ))}
    </div>
  );
}
