import { render, screen } from '@testing-library/react';
import { Card } from './Card';
import { characters } from '../test-utils/fixtures';

describe('Card', () => {
  it('shows item name and description', () => {
    render(<Card item={characters[0]} />);

    expect(
      screen.getByRole('heading', { name: 'Rick Sanchez' })
    ).toBeInTheDocument();
    expect(
      screen.getByText('Human from Earth. Status: Alive.')
    ).toBeInTheDocument();
  });
});
