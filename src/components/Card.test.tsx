import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { Card } from './Card';
import { useSelectedItemsStore } from '../store/selectedItemsStore';
import { characters } from '../test-utils/fixtures';

describe('Card', () => {
  beforeEach(() => {
    useSelectedItemsStore.getState().unselectAll();
  });

  it('shows item name and description', () => {
    render(
      <MemoryRouter>
        <Card item={characters[0]} />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: 'Rick Sanchez' })
    ).toBeInTheDocument();
    expect(
      screen.getByText('Human from Earth. Status: Alive.')
    ).toBeInTheDocument();
  });

  it('toggles item selection with the checkbox', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Card item={characters[0]} />
      </MemoryRouter>
    );

    const checkbox = screen.getByRole('checkbox', { name: /select rick/i });
    await user.click(checkbox);

    expect(checkbox).toBeChecked();
    expect(useSelectedItemsStore.getState().selectedItems).toEqual([
      characters[0],
    ]);

    await user.click(checkbox);

    expect(checkbox).not.toBeChecked();
    expect(useSelectedItemsStore.getState().selectedItems).toEqual([]);
  });
});
