import { Component, type ChangeEvent, type FormEvent } from 'react';

type SearchProps = {
  storageKey: string;
  onSearch: (searchText: string) => void;
  isLoading: boolean;
};

type SearchState = {
  searchText: string;
};

export class Search extends Component<SearchProps, SearchState> {
  state: SearchState = {
    searchText: '',
  };

  componentDidMount() {
    const savedSearch = localStorage.getItem(this.props.storageKey);

    if (savedSearch) {
      this.setState({
        searchText: savedSearch,
      });
    }
  }

  handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    this.setState({
      searchText: event.target.value,
    });
  };

  handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    this.props.onSearch(this.state.searchText);
  };

  render() {
    return (
      <form className="search-form" onSubmit={this.handleSubmit}>
        <input
          type="search"
          placeholder="Type a character name"
          value={this.state.searchText}
          onChange={this.handleChange}
        />
        <button type="submit" disabled={this.props.isLoading}>
          Search
        </button>
      </form>
    );
  }
}
