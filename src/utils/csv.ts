import type { CharacterItem } from '../types';

function escapeCsvValue(value: string | number) {
  const stringValue = String(value);

  if (/[",\n]/.test(stringValue)) {
    return `"${stringValue.replaceAll('"', '""')}"`;
  }

  return stringValue;
}

export function buildSelectedItemsCsv(items: CharacterItem[], origin: string) {
  const rows = [
    ['id', 'name', 'description', 'detailsUrl'],
    ...items.map((item) => [
      item.id,
      item.name,
      item.description,
      `${origin}/?detailsId=${item.id}`,
    ]),
  ];

  return rows
    .map((row) => row.map((value) => escapeCsvValue(value)).join(','))
    .join('\n');
}
