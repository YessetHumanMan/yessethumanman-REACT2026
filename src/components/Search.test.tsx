import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Search } from './Search';

const storageKey = 'lastSearchTerm';

describe('Search', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders empty input when localStorage is empty', () => {
    render(
      <Search storageKey={storageKey} onSearch={vi.fn()} isLoading={false} />
    );

    expect(screen.getByPlaceholderText('Type a character name')).toHaveValue(
      ''
    );
    expect(screen.getByRole('button', { name: 'Search' })).toBeEnabled();
  });

  it('shows saved search term from localStorage', () => {
    localStorage.setItem(storageKey, 'Rick');

    render(
      <Search storageKey={storageKey} onSearch={vi.fn()} isLoading={false} />
    );

    expect(screen.getByPlaceholderText('Type a character name')).toHaveValue(
      'Rick'
    );
  });

  it('updates input and calls search callback on submit', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();

    render(
      <Search storageKey={storageKey} onSearch={onSearch} isLoading={false} />
    );

    await user.type(
      screen.getByPlaceholderText('Type a character name'),
      'Morty'
    );
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(onSearch).toHaveBeenCalledWith('Morty');
  });

  it('disables search button while loading', () => {
    render(
      <Search storageKey={storageKey} onSearch={vi.fn()} isLoading={true} />
    );

    expect(screen.getByRole('button', { name: 'Search' })).toBeDisabled();
  });
});
