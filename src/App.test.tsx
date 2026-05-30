import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { getCharacters } from './api/charactersApi';
import { characters } from './test-utils/fixtures';

vi.mock('./api/charactersApi', () => ({
  getCharacters: vi.fn(),
}));

const mockedGetCharacters = vi.mocked(getCharacters);

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    mockedGetCharacters.mockReset();
  });

  it('loads first page on mount and shows results', async () => {
    mockedGetCharacters.mockResolvedValue({ items: characters, totalPages: 1 });

    render(<App />);

    expect(screen.getByText('Loading characters...')).toBeVisible();

    expect(
      await screen.findByRole('heading', { name: 'Rick Sanchez' })
    ).toBeVisible();
    expect(mockedGetCharacters).toHaveBeenCalledWith('', 1);
  });

  it('loads saved search term from localStorage on mount', async () => {
    localStorage.setItem('lastSearchTerm', 'Morty');
    mockedGetCharacters.mockResolvedValue({ items: [characters[1]], totalPages: 1 });

    render(<App />);

    expect(screen.getByPlaceholderText('Type a character name')).toHaveValue(
      'Morty'
    );
    expect(
      await screen.findByRole('heading', { name: 'Morty Smith' })
    ).toBeVisible();
    expect(mockedGetCharacters).toHaveBeenCalledWith('Morty', 1);
  });

  it('saves trimmed search term and loads new results', async () => {
    const user = userEvent.setup();

    mockedGetCharacters
      .mockResolvedValueOnce({ items: characters, totalPages: 1 })
      .mockResolvedValueOnce({ items: [characters[1]], totalPages: 1 });

    render(<App />);

    await screen.findByRole('heading', { name: 'Rick Sanchez' });

    await user.clear(screen.getByPlaceholderText('Type a character name'));
    await user.type(
      screen.getByPlaceholderText('Type a character name'),
      ' Morty '
    );
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(localStorage.getItem('lastSearchTerm')).toBe('Morty');

    await waitFor(() => {
      expect(mockedGetCharacters).toHaveBeenLastCalledWith('Morty', 1);
    });
    expect(
      await screen.findByRole('heading', { name: 'Morty Smith' })
    ).toBeVisible();
  });

  it('does not request again when search term is unchanged', async () => {
    const user = userEvent.setup();

    localStorage.setItem('lastSearchTerm', 'Rick');
    mockedGetCharacters.mockResolvedValue({ items: [characters[0]], totalPages: 1 });

    render(<App />);

    await screen.findByRole('heading', { name: 'Rick Sanchez' });
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(mockedGetCharacters).toHaveBeenCalledTimes(1);
  });

  it('reuses cached page data and refetches after manual refresh', async () => {
    const user = userEvent.setup();

    mockedGetCharacters
      .mockResolvedValueOnce({ items: [characters[0]], totalPages: 2 })
      .mockResolvedValueOnce({ items: [characters[1]], totalPages: 2 })
      .mockResolvedValueOnce({ items: [characters[0]], totalPages: 2 });

    render(<App />);

    expect(
      await screen.findByRole('heading', { name: 'Rick Sanchez' })
    ).toBeVisible();

    await user.click(screen.getByRole('button', { name: '2' }));

    expect(
      await screen.findByRole('heading', { name: 'Morty Smith' })
    ).toBeVisible();

    await user.click(screen.getByRole('button', { name: '1' }));

    expect(
      await screen.findByRole('heading', { name: 'Rick Sanchez' })
    ).toBeVisible();
    expect(mockedGetCharacters).toHaveBeenCalledTimes(2);

    await user.click(screen.getByRole('button', { name: 'Refresh' }));

    await waitFor(() => {
      expect(mockedGetCharacters).toHaveBeenCalledTimes(3);
    });
    expect(mockedGetCharacters).toHaveBeenLastCalledWith('', 1);
  });

  it('shows API error message', async () => {
    mockedGetCharacters.mockRejectedValue(
      new Error('Server error. Please try again later.')
    );

    render(<App />);

    expect(
      await screen.findByText('Server error. Please try again later.')
    ).toBeVisible();
  });
});
