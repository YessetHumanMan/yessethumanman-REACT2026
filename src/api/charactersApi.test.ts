import { getCharacterDetails, getCharacters } from './charactersApi';

const apiCharacter = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  image: 'https://example.com/rick.png',
  origin: {
    name: 'Earth',
  },
  location: {
    name: 'Earth',
  },
};

function createFetchResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}

describe('getCharacters', () => {
  let fetchMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.useFakeTimers();
    fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('fetches first page without search term', async () => {
    fetchMock.mockResolvedValue(
      createFetchResponse(200, {
        info: { pages: 1 },
        results: [apiCharacter],
      })
    );

    const request = getCharacters('');

    await vi.advanceTimersByTimeAsync(300);
    const result = await request;

    expect(fetchMock).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?page=1'
    );
    expect(result).toEqual({
      items: [
        {
          id: 1,
          name: 'Rick Sanchez',
          description: 'Human from Earth. Status: Alive.',
        },
      ],
      totalPages: 1,
    });
  });

  it('trims and sends search term', async () => {
    fetchMock.mockResolvedValue(
      createFetchResponse(200, {
        info: { pages: 1 },
        results: [apiCharacter],
      })
    );

    const request = getCharacters(' Rick ');

    await vi.advanceTimersByTimeAsync(300);
    await request;

    expect(fetchMock).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?page=1&name=Rick'
    );
  });

  it('throws readable message for 404 response', async () => {
    fetchMock.mockResolvedValue(createFetchResponse(404, {}));

    const request = expect(getCharacters('unknown')).rejects.toThrow(
      'No characters found. Try another search term.'
    );

    await vi.advanceTimersByTimeAsync(300);
    await request;
  });

  it('throws readable message for server error', async () => {
    fetchMock.mockResolvedValue(createFetchResponse(500, {}));

    const request = expect(getCharacters('Rick')).rejects.toThrow(
      'Server error. Please try again later.'
    );

    await vi.advanceTimersByTimeAsync(300);
    await request;
  });

  it('fetches character details', async () => {
    fetchMock.mockResolvedValue(createFetchResponse(200, apiCharacter));

    const request = getCharacterDetails('1');

    await vi.advanceTimersByTimeAsync(300);
    const result = await request;

    expect(fetchMock).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character/1'
    );
    expect(result).toEqual({
      id: 1,
      name: 'Rick Sanchez',
      description: 'Human from Earth. Status: Alive.',
      image: 'https://example.com/rick.png',
      status: 'Alive',
      species: 'Human',
      gender: 'Male',
      origin: 'Earth',
      location: 'Earth',
    });
  });

  it('throws readable message when details are not found', async () => {
    fetchMock.mockResolvedValue(createFetchResponse(404, {}));

    const request = expect(getCharacterDetails('404')).rejects.toThrow(
      'Character details were not found.'
    );

    await vi.advanceTimersByTimeAsync(300);
    await request;
  });
});
