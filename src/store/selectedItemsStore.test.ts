import { useSelectedItemsStore } from './selectedItemsStore';
import { characters } from '../test-utils/fixtures';

describe('useSelectedItemsStore', () => {
  beforeEach(() => {
    useSelectedItemsStore.getState().unselectAll();
  });

  it('selects, unselects and clears items', () => {
    const store = useSelectedItemsStore.getState();

    store.toggleItem(characters[0]);

    expect(useSelectedItemsStore.getState().isSelected(characters[0].id)).toBe(
      true
    );
    expect(useSelectedItemsStore.getState().selectedItems).toEqual([
      characters[0],
    ]);

    useSelectedItemsStore.getState().toggleItem(characters[0]);

    expect(useSelectedItemsStore.getState().isSelected(characters[0].id)).toBe(
      false
    );

    useSelectedItemsStore.getState().toggleItem(characters[1]);
    useSelectedItemsStore.getState().unselectAll();

    expect(useSelectedItemsStore.getState().selectedItems).toEqual([]);
  });
});
