export const charactersQueryKeys = {
  list: (searchTerm: string, page: number) => ['characters', searchTerm, page] as const,
  details: (id?: string) => ['character-details', id] as const,
};
