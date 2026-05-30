import { useEffect } from 'react';
import { QueryClientProvider, useQueryClient } from '@tanstack/react-query';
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
import {
  charactersQueryKeys,
  useCharactersQuery,
} from './query/charactersQueries';
import { queryClient } from './query/queryClient';

const STORAGE_KEY = 'lastSearchTerm';

function getPageFromParams(searchParams: URLSearchParams) {
  const parsedPage = Number(searchParams.get('page'));

  return Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
}

function AppContent() {
  const queryClient = useQueryClient();
  const [lastSearchTerm, setLastSearchTerm] = useLocalStorage(STORAGE_KEY);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const hasDetails = Boolean(useMatch('/details/:detailsId'));
  const currentPage = getPageFromParams(searchParams);
  const charactersQuery = useCharactersQuery(lastSearchTerm, currentPage);
  const items = charactersQuery.data?.items ?? [];
  const totalPages = charactersQuery.data?.totalPages ?? 1;
  const errorMessage = charactersQuery.error
    ? charactersQuery.error.message
    : '';
  const isLoading = charactersQuery.isPending;

  useEffect(() => {
    if (!searchParams.get('page')) {
      const path = location.pathname === '/details' ? '/' : location.pathname;
      navigate(`${path}?page=1`, { replace: true });
    }
  }, [location.pathname, navigate, searchParams]);

  const handleSearch = (searchText: string) => {
    const trimmedText = searchText.trim();

    if (trimmedText !== lastSearchTerm) {
      setLastSearchTerm(trimmedText);
    }

    navigate('/?page=1');
  };

  const handlePageChange = (page: number) => {
    const pathname = hasDetails ? location.pathname : '/';
    navigate(`${pathname}?page=${page}`);
  };

  const handleRefresh = () => {
    void queryClient.invalidateQueries({
      queryKey: charactersQueryKeys.list(lastSearchTerm, currentPage),
    });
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
            onRefresh={handleRefresh}
            isRefreshing={charactersQuery.isFetching}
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
      <QueryClientProvider client={queryClient}>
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
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
