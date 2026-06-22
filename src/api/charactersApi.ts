import type {
  CharacterApiResponse,
  CharacterDetails,
  CharacterDetailsApiResponse,
  CharacterItem,
  CharacterSearchResult,
} from '../types';

const API_URL = 'https://rickandmortyapi.com/api/character';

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

  const response = await fetch(`${API_URL}?${params.toString()}`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    if (response.status === 404) {
      return { items: [], totalPages: 1 };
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
  const response = await fetch(`${API_URL}/${id}`, {
    cache: 'no-store',
  });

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
