import { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Outlet,
  Route,
  Routes,
  useLocation,
  useMatch,
  useNavigate,
  useSearchParams,
} from 'react-router-dom';
import './App.css';
import { getCharacters } from './api/charactersApi';
import { ErrorBoundary } from './components/ErrorBoundary';
import { DetailsPanel } from './components/DetailsPanel';
import { ErrorTester } from './components/ErrorTester';
import { Header } from './components/Header';
import { Results } from './components/Results';
import { Search } from './components/Search';
import { SelectedItemsFlyout } from './components/SelectedItemsFlyout';
import { ThemeProvider } from './context/ThemeProvider';
import { useLocalStorage } from './hooks/useLocalStorage';
import { About } from './pages/About';
import { NotFound } from './pages/NotFound';
import type { CharacterItem } from './types';

const STORAGE_KEY = 'lastSearchTerm';

function getPageFromParams(searchParams: URLSearchParams) {
  const parsedPage = Number(searchParams.get('page'));

  return Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
}

function AppContent() {
  const [items, setItems] = useState<CharacterItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [totalPages, setTotalPages] = useState(1);
  const [lastSearchTerm, setLastSearchTerm] = useLocalStorage(STORAGE_KEY);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const hasDetails = Boolean(useMatch('/details/:detailsId'));
  const currentPage = getPageFromParams(searchParams);

  useEffect(() => {
    if (!searchParams.get('page')) {
      const path = location.pathname === '/details' ? '/' : location.pathname;
      navigate(`${path}?page=1`, { replace: true });
    }
  }, [location.pathname, navigate, searchParams]);

  useEffect(() => {
    let isActive = true;
    queueMicrotask(() => {
      if (isActive) {
        setIsLoading(true);
        setErrorMessage('');
      }
    });

    getCharacters(lastSearchTerm, currentPage)
      .then(({ items: nextItems, totalPages: nextTotalPages }) => {
        if (isActive) {
          setItems(nextItems);
          setTotalPages(nextTotalPages);
        }
      })
      .catch((error: unknown) => {
        const message =
          error instanceof Error
            ? error.message
            : 'Something went wrong. Please try again.';

        if (isActive) {
          setItems([]);
          setTotalPages(1);
          setErrorMessage(message);
        }
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, [currentPage, lastSearchTerm]);

  const handleSearch = (searchText: string) => {
    const trimmedText = searchText.trim();

    if (trimmedText !== lastSearchTerm) {
      setIsLoading(true);
      setLastSearchTerm(trimmedText);
    }

    navigate('/?page=1');
  };

  const handlePageChange = (page: number) => {
    const pathname = hasDetails ? location.pathname : '/';
    setIsLoading(true);
    navigate(`${pathname}?page=${page}`);
  };

  return (
    <main className="app">
      <section className="search-section">
        <Header />
        <Search
          storageKey={STORAGE_KEY}
          onSearch={handleSearch}
          isLoading={isLoading}
        />
      </section>

      <div className={hasDetails ? 'content-layout split' : 'content-layout'}>
        <section className="results-section">
          <Results
            items={items}
            isLoading={isLoading}
            errorMessage={errorMessage}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
          <ErrorTester />
        </section>
        <Outlet />
      </div>
      <SelectedItemsFlyout />
    </main>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<AppContent />}>
              <Route path="details/:detailsId" element={<DetailsPanel />} />
            </Route>
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
