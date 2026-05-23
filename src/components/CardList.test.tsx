import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CardList } from './CardList';
import { characters } from '../test-utils/fixtures';

describe('CardList', () => {
  it('renders all result cards', () => {
    render(
      <MemoryRouter>
        <CardList items={characters} />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();
    expect(screen.getByRole('heading', { name: 'Morty Smith' })).toBeVisible();
    expect(screen.getAllByRole('article')).toHaveLength(2);
  });
});
