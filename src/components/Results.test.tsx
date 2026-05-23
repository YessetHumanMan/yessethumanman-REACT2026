import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Results } from './Results';
import { characters } from '../test-utils/fixtures';

describe('Results', () => {
  it('shows loading state', () => {
    render(<Results items={[]} isLoading={true} errorMessage="" />);

    expect(screen.getByLabelText('Loading')).toBeInTheDocument();
    expect(screen.getByText('Loading characters...')).toBeVisible();
  });

  it('shows error message', () => {
    render(
      <Results
        items={[]}
        isLoading={false}
        errorMessage="Server error. Please try again later."
      />
    );

    expect(
      screen.getByText('Server error. Please try again later.')
    ).toBeVisible();
  });

  it('shows empty state', () => {
    render(<Results items={[]} isLoading={false} errorMessage="" />);

    expect(screen.getByText('No items yet.')).toBeVisible();
  });

  it('shows result items', () => {
    render(
      <MemoryRouter>
        <Results items={characters} isLoading={false} errorMessage="" />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();
    expect(screen.getByRole('heading', { name: 'Morty Smith' })).toBeVisible();
  });
});
