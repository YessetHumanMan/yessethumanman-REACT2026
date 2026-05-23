import { buildSelectedItemsCsv } from './csv';
import { characters } from '../test-utils/fixtures';

describe('buildSelectedItemsCsv', () => {
  it('contains selected item data and details urls', () => {
    const csv = buildSelectedItemsCsv([characters[0]], 'https://example.com');

    expect(csv).toContain('id,name,description,detailsUrl');
    expect(csv).toContain('Rick Sanchez');
    expect(csv).toContain('https://example.com/details/1');
  });

  it('escapes csv values with commas and quotes', () => {
    const csv = buildSelectedItemsCsv(
      [
        {
          id: 10,
          name: 'Name, with comma',
          description: 'Description with "quote"',
        },
      ],
      'https://example.com'
    );

    expect(csv).toContain('"Name, with comma"');
    expect(csv).toContain('"Description with ""quote"""');
  });
});
