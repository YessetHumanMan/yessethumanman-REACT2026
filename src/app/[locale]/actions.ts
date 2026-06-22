'use server';

import { redirect } from '../../i18n/navigation';
import type { Locale } from '../../i18n/routing';

export async function searchCharactersAction(formData: FormData) {
  const query = String(formData.get('query') ?? '').trim();
  const locale = String(formData.get('locale') ?? 'en') as Locale;

  redirect({
    href: {
      pathname: '/',
      query: query ? { query, page: 1 } : { page: 1 },
    },
    locale,
  });
}
