import { getTranslations } from 'next-intl/server';
import { searchCharactersAction } from '../app/[locale]/actions';

type SearchProps = {
  locale: string;
  query: string;
};

export async function Search({ locale, query }: SearchProps) {
  const t = await getTranslations({ locale, namespace: 'search' });

  return (
    <form className="search-form" action={searchCharactersAction}>
      <input type="hidden" name="locale" value={locale} />
      <input
        type="search"
        name="query"
        aria-label={t('label')}
        placeholder={t('placeholder')}
        defaultValue={query}
      />
      <button type="submit">{t('button')}</button>
    </form>
  );
}
