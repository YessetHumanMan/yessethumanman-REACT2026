import { render, screen } from '@testing-library/react';
import { CardList } from './CardList';
import { characters } from '../test-utils/fixtures';

describe('CardList', () => {
  it('renders all result cards', () => {
    render(<CardList items={characters} />);

    expect(screen.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();
    expect(screen.getByRole('heading', { name: 'Morty Smith' })).toBeVisible();
    expect(screen.getAllByRole('article')).toHaveLength(2);
  });
});
