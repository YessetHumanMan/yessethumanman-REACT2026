export type CharacterItem = {
  id: number;
  name: string;
  description: string;
};

export type CharacterDetails = CharacterItem & {
  image: string;
  status: string;
  species: string;
  gender: string;
  origin: string;
  location: string;
};

export type CharacterSearchResult = {
  items: CharacterItem[];
  totalPages: number;
};

export type CharacterApiResponse = {
  info: {
    pages: number;
  };
  results: {
    id: number;
    name: string;
    status: string;
    species: string;
    gender: string;
    image: string;
    origin: {
      name: string;
    };
    location: {
      name: string;
    };
  }[];
};

export type CharacterDetailsApiResponse = {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  image: string;
  origin: {
    name: string;
  };
  location: {
    name: string;
  };
};
