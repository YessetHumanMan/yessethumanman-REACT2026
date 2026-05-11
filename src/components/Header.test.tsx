import { render, screen } from '@testing-library/react';
import { Header } from './Header';

describe('Header', () => {
  it('shows app title and description', () => {
    render(<Header />);

    expect(
      screen.getByRole('heading', { name: 'Rick and Morty Search' })
    ).toBeVisible();
    expect(screen.getByText('Search characters by name.')).toBeVisible();
  });
});
