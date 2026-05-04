import type { CharacterApiResponse, CharacterItem } from '../types';

const API_URL = 'https://rickandmortyapi.com/api/character';

function waitSmallDelay() {
  return new Promise((resolve) => {
    setTimeout(resolve, 300);
  });
}

export async function getCharacters(
  searchTerm: string
): Promise<CharacterItem[]> {
  const trimmedTerm = searchTerm.trim();
  const params = new URLSearchParams();

  params.set('page', '1');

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

  return data.results.map((character) => ({
    id: character.id,
    name: character.name,
    description: `${character.species} from ${character.location.name}. Status: ${character.status}.`,
  }));
}
