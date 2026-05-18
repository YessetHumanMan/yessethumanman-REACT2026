import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { NotFound } from './NotFound';

describe('NotFound', () => {
  it('shows not found message and main app link', () => {
    render(
      <MemoryRouter>
        <NotFound />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: '404' })).toBeVisible();
    expect(screen.getByText('Page was not found.')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Return to main app' })).toHaveAttribute(
      'href',
      '/?page=1'
    );
  });
});
