import { Component } from 'react';
import './App.css';
import { getCharacters } from './api/charactersApi';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ErrorTester } from './components/ErrorTester';
import { Header } from './components/Header';
import { Results } from './components/Results';
import { Search } from './components/Search';
import type { CharacterItem } from './types';

const STORAGE_KEY = 'lastSearchTerm';

type AppState = {
  items: CharacterItem[];
  isLoading: boolean;
  errorMessage: string;
  lastSearchTerm: string;
};

class AppContent extends Component<object, AppState> {
  state: AppState = {
    items: [],
    isLoading: false,
    errorMessage: '',
    lastSearchTerm: localStorage.getItem(STORAGE_KEY) || '',
  };

  componentDidMount() {
    this.loadCharacters(this.state.lastSearchTerm);
  }

  loadCharacters = (searchTerm: string) => {
    this.setState({
      isLoading: true,
      errorMessage: '',
    });

    getCharacters(searchTerm)
      .then((items) => {
        this.setState({
          items,
          isLoading: false,
        });
      })
      .catch((error: unknown) => {
        const message =
          error instanceof Error
            ? error.message
            : 'Something went wrong. Please try again.';

        this.setState({
          items: [],
          isLoading: false,
          errorMessage: message,
        });
      });
  };

  handleSearch = (searchText: string) => {
    const trimmedText = searchText.trim();

    if (trimmedText === this.state.lastSearchTerm) {
      return;
    }

    localStorage.setItem(STORAGE_KEY, trimmedText);

    this.setState(
      {
        lastSearchTerm: trimmedText,
      },
      () => {
        this.loadCharacters(trimmedText);
      }
    );
  };

  render() {
    return (
      <main className="app">
        <section className="search-section">
          <Header />
          <Search
            storageKey={STORAGE_KEY}
            onSearch={this.handleSearch}
            isLoading={this.state.isLoading}
          />
        </section>

        <section className="results-section">
          <Results
            items={this.state.items}
            isLoading={this.state.isLoading}
            errorMessage={this.state.errorMessage}
          />
          <ErrorTester />
        </section>
      </main>
    );
  }
}

class App extends Component {
  render() {
    return (
      <ErrorBoundary>
        <AppContent />
      </ErrorBoundary>
    );
  }
}

export default App;
