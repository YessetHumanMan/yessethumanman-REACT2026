import type { CharacterItem } from '../types';
import { Card } from './Card';

type CardListProps = {
  items: CharacterItem[];
  page?: number;
};

export function CardList({ items, page = 1 }: CardListProps) {
  return (
    <div className="card-list">
      {items.map((item) => (
        <Card key={item.id} item={item} page={page} />
      ))}
    </div>
  );
}
