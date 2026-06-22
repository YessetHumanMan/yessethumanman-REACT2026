import { getCharacterDetails, getCharacters } from '../../../api/charactersApi';
import { buildSelectedItemsCsv } from '../../../utils/csv';
import type { CharacterItem } from '../../../types';

async function getItemsForCsv(request: Request): Promise<CharacterItem[]> {
  const url = new URL(request.url);
  const ids = url.searchParams.get('ids');
  const query = url.searchParams.get('query') ?? '';

  if (ids) {
    const idList = ids
      .split(',')
      .map((id) => id.trim())
      .filter(Boolean);
    const details = await Promise.all(idList.map((id) => getCharacterDetails(id)));

    return details.map(({ id, name, description }) => ({ id, name, description }));
  }

  const result = await getCharacters(query, 1);

  return result.items;
}

export async function GET(request: Request) {
  const items = await getItemsForCsv(request);
  const url = new URL(request.url);
  const csv = buildSelectedItemsCsv(items, url.origin);

  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="characters-${items.length}.csv"`,
    },
  });
}
