import { create } from 'zustand';
import type { CharacterItem } from '../types';

type SelectedItemsState = {
  selectedItems: CharacterItem[];
  selectedItemIds: number[];
  isSelected: (id: number) => boolean;
  toggleItem: (item: CharacterItem) => void;
  unselectAll: () => void;
};

export const useSelectedItemsStore = create<SelectedItemsState>((set, get) => ({
  selectedItems: [],
  selectedItemIds: [],
  isSelected: (id) => get().selectedItemIds.includes(id),
  toggleItem: (item) => {
    const isAlreadySelected = get().selectedItemIds.includes(item.id);

    set((state) => {
      if (isAlreadySelected) {
        return {
          selectedItems: state.selectedItems.filter(
            (selectedItem) => selectedItem.id !== item.id
          ),
          selectedItemIds: state.selectedItemIds.filter((id) => id !== item.id),
        };
      }

      return {
        selectedItems: [...state.selectedItems, item],
        selectedItemIds: [...state.selectedItemIds, item.id],
      };
    });
  },
  unselectAll: () => set({ selectedItems: [], selectedItemIds: [] }),
}));
