import { getCharacters } from '../../api/charactersApi';
import { Header } from '../../components/Header';
import { DetailsPanel } from '../../components/DetailsPanel';
import { Results } from '../../components/Results';
import { Search } from '../../components/Search';
import { SelectedItemsFlyout } from '../../components/SelectedItemsFlyout';
import type { CharacterItem } from '../../types';

type HomePageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    query?: string;
    page?: string;
    detailsId?: string;
  }>;
};

function getPage(page?: string) {
  const parsed = Number(page);

  return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
}

export default async function HomePage({ params, searchParams }: HomePageProps) {
  const { locale } = await params;
  const currentSearchParams = await searchParams;
  const query = currentSearchParams.query ?? '';
  const currentPage = getPage(currentSearchParams.page);
  const detailsId = currentSearchParams.detailsId;

  let items: CharacterItem[] = [];
  let totalPages = 1;
  let errorMessage = '';

  try {
    const result = await getCharacters(query, currentPage);
    items = result.items;
    totalPages = result.totalPages;
  } catch (error) {
    errorMessage = error instanceof Error ? error.message : 'Server error. Please try again later.';
  }

  return (
    <main className="app">
      <section className="search-section">
        <Header locale={locale} />
        <Search locale={locale} query={query} />
      </section>

      <div className="content-layout split">
        <section className="results-section">
          <Results
            items={items}
            errorMessage={errorMessage}
            currentPage={currentPage}
            totalPages={totalPages}
            query={query}
            detailsId={detailsId}
            locale={locale}
          />
        </section>
        <DetailsPanel id={detailsId} page={currentPage} query={query} locale={locale} />
      </div>
      <SelectedItemsFlyout />
    </main>
  );
}
