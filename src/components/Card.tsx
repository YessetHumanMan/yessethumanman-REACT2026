'use client';

import type { ChangeEvent, MouseEvent } from 'react';
import { Link } from '../i18n/navigation';
import { useSelectedItemsStore } from '../store/selectedItemsStore';
import type { CharacterItem } from '../types';

type CardProps = {
  item: CharacterItem;
  page: number;
  query: string;
  selectLabel: string;
};

export function Card({ item, page, query, selectLabel }: CardProps) {
  const isSelected = useSelectedItemsStore((state) => state.isSelected(item.id));
  const toggleItem = useSelectedItemsStore((state) => state.toggleItem);

  const handleSelectionClick = (event: MouseEvent<HTMLLabelElement>) => {
    event.stopPropagation();
  };

  const handleSelectionChange = (event: ChangeEvent<HTMLInputElement>) => {
    event.stopPropagation();
    toggleItem(item);
  };

  return (
    <article className="result-card" aria-label={`Open details for ${item.name}`}>
      <label className="card-selection" onClick={handleSelectionClick}>
        <input
          type="checkbox"
          checked={isSelected}
          onChange={handleSelectionChange}
          aria-label={`${selectLabel} ${item.name}`}
        />
        <span>{selectLabel}</span>
      </label>
      <Link
        className="card-content"
        href={{
          pathname: '/',
          query: { page, query, detailsId: item.id },
        }}
      >
        <h3>{item.name}</h3>
        <p>{item.description}</p>
      </Link>
    </article>
  );
}
