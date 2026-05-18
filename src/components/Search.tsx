import { type ChangeEvent, type FormEvent, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

type SearchProps = {
  storageKey: string;
  onSearch: (searchText: string) => void;
  isLoading: boolean;
};

export function Search({ storageKey, onSearch, isLoading }: SearchProps) {
  const [savedSearch] = useLocalStorage(storageKey);
  const [searchText, setSearchText] = useState(savedSearch);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchText(event.target.value);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(searchText);
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        type="search"
        placeholder="Type a character name"
        value={searchText}
        onChange={handleChange}
      />
      <button type="submit" disabled={isLoading}>
        Search
      </button>
    </form>
  );
}
