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
      `${origin}/details/${item.id}`,
    ]),
  ];

  return rows
    .map((row) => row.map((value) => escapeCsvValue(value)).join(','))
    .join('\n');
}

export function downloadSelectedItemsCsv(items: CharacterItem[], origin: string) {
  const csv = buildSelectedItemsCsv(items, origin);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = `${items.length}_items.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
