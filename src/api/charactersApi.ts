import type {
  CharacterApiResponse,
  CharacterDetails,
  CharacterDetailsApiResponse,
  CharacterItem,
  CharacterSearchResult,
} from '../types';

const API_URL = 'https://rickandmortyapi.com/api/character';

function waitSmallDelay() {
  return new Promise((resolve) => {
    setTimeout(resolve, 300);
  });
}

function mapCharacter(character: CharacterDetailsApiResponse): CharacterItem {
  return {
    id: character.id,
    name: character.name,
    description: `${character.species} from ${character.location.name}. Status: ${character.status}.`,
  };
}

export async function getCharacters(
  searchTerm: string,
  page = 1
): Promise<CharacterSearchResult> {
  const trimmedTerm = searchTerm.trim();
  const params = new URLSearchParams();

  params.set('page', String(page));

  if (trimmedTerm) {
    params.set('name', trimmedTerm);
  }

  await waitSmallDelay();

  const response = await fetch(`${API_URL}?${params.toString()}`);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('No characters found. Try another search term.');
    }

    throw new Error('Server error. Please try again later.');
  }

  const data = (await response.json()) as CharacterApiResponse;

  return {
    items: data.results.map(mapCharacter),
    totalPages: data.info?.pages ?? 1,
  };
}

export async function getCharacterDetails(id: string): Promise<CharacterDetails> {
  await waitSmallDelay();

  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error('Character details were not found.');
  }

  const character = (await response.json()) as CharacterDetailsApiResponse;

  return {
    ...mapCharacter(character),
    image: character.image,
    status: character.status,
    species: character.species,
    gender: character.gender,
    origin: character.origin.name,
    location: character.location.name,
  };
}
