import type { ChangeEvent, KeyboardEvent, MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelectedItemsStore } from '../store/selectedItemsStore';
import type { CharacterItem } from '../types';

type CardProps = {
  item: CharacterItem;
  page?: number;
};

export function Card({ item, page = 1 }: CardProps) {
  const navigate = useNavigate();
  const isSelected = useSelectedItemsStore((state) => state.isSelected(item.id));
  const toggleItem = useSelectedItemsStore((state) => state.toggleItem);
  const detailsPath = `/details/${item.id}?page=${page}`;

  const openDetails = () => {
    navigate(detailsPath);
  };

  const handleSelectionClick = (event: MouseEvent<HTMLLabelElement>) => {
    event.stopPropagation();
  };

  const handleSelectionChange = (event: ChangeEvent<HTMLInputElement>) => {
    event.stopPropagation();
    toggleItem(item);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openDetails();
    }
  };

  return (
    <article
      className="result-card"
      tabIndex={0}
      onClick={openDetails}
      onKeyDown={handleKeyDown}
      aria-label={`Open details for ${item.name}`}
    >
      <label className="card-selection" onClick={handleSelectionClick}>
        <input
          type="checkbox"
          checked={isSelected}
          onChange={handleSelectionChange}
          aria-label={`Select ${item.name}`}
        />
        <span>Select</span>
      </label>
      <div className="card-content">
        <h3>{item.name}</h3>
        <p>{item.description}</p>
      </div>
    </article>
  );
}
