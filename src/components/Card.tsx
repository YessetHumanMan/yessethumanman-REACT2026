import type { CharacterItem } from '../types';
import { RouterLink } from './RouterLink';

type CardProps = {
  item: CharacterItem;
  page?: number;
};

export function Card({ item, page = 1 }: CardProps) {
  return (
    <article className="result-card">
      <RouterLink to={`/details/${item.id}?page=${page}`}>
        <h3>{item.name}</h3>
      </RouterLink>
      <p>{item.description}</p>
    </article>
  );
}
