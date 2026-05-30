import { useQuery } from '@tanstack/react-query';
import { getCharacterDetails, getCharacters } from '../api/charactersApi';

export const charactersQueryKeys = {
  all: ['characters'] as const,
  list: (searchTerm: string, page: number) =>
    [...charactersQueryKeys.all, 'list', searchTerm, page] as const,
  details: (id: string) => [...charactersQueryKeys.all, 'details', id] as const,
};

export function useCharactersQuery(searchTerm: string, page: number) {
  return useQuery({
    queryKey: charactersQueryKeys.list(searchTerm, page),
    queryFn: () => getCharacters(searchTerm, page),
  });
}

export function useCharacterDetailsQuery(id: string | undefined) {
  return useQuery({
    queryKey: charactersQueryKeys.details(id ?? ''),
    queryFn: () => getCharacterDetails(id ?? ''),
    enabled: Boolean(id),
  });
}
