export type CharacterItem = {
  id: number;
  name: string;
  description: string;
};

export type CharacterApiResponse = {
  results: {
    id: number;
    name: string;
    status: string;
    species: string;
    location: {
      name: string;
    };
  }[];
};
