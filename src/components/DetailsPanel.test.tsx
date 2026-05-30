import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { getCharacterDetails } from '../api/charactersApi';
import { queryClient } from '../query/queryClient';
import { DetailsPanel } from './DetailsPanel';

vi.mock('../api/charactersApi', () => ({
  getCharacterDetails: vi.fn(),
}));

const mockedGetCharacterDetails = vi.mocked(getCharacterDetails);

const details = {
  id: 1,
  name: 'Rick Sanchez',
  description: 'Human from Citadel of Ricks. Status: Alive.',
  image: 'https://example.com/rick.png',
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  origin: 'Earth',
  location: 'Citadel of Ricks',
};

function renderDetailsPanel(initialEntry = '/details/1?page=2') {
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[initialEntry]}>
        <Routes>
          <Route path="/details/:detailsId" element={<DetailsPanel />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>
  );
}

describe('DetailsPanel', () => {
  beforeEach(() => {
    mockedGetCharacterDetails.mockReset();
  });

  it('loads and shows character details', async () => {
    mockedGetCharacterDetails.mockResolvedValue(details);

    renderDetailsPanel();

    expect(screen.getByText('Loading details...')).toBeVisible();
    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();
    expect(screen.getByAltText('Rick Sanchez')).toHaveAttribute('src', details.image);
    expect(screen.getByRole('link', { name: 'Close' })).toHaveAttribute(
      'href',
      '/?page=2'
    );
    expect(mockedGetCharacterDetails).toHaveBeenCalledWith('1');
  });

  it('reuses cached details and refetches after manual refresh', async () => {
    const user = userEvent.setup();
    mockedGetCharacterDetails.mockResolvedValue(details);

    const firstRender = renderDetailsPanel();

    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();
    expect(mockedGetCharacterDetails).toHaveBeenCalledTimes(1);

    firstRender.unmount();
    renderDetailsPanel();

    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();
    expect(mockedGetCharacterDetails).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: 'Refresh' }));

    await waitFor(() => {
      expect(mockedGetCharacterDetails).toHaveBeenCalledTimes(2);
    });
  });

  it('shows details loading error', async () => {
    mockedGetCharacterDetails.mockRejectedValue(
      new Error('Character details were not found.')
    );

    renderDetailsPanel('/details/404?page=3');

    expect(await screen.findByText('Character details were not found.')).toBeVisible();
  });
});
