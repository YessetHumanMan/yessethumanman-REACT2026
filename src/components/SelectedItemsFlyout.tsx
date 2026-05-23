import { useSelectedItemsStore } from '../store/selectedItemsStore';
import { downloadSelectedItemsCsv } from '../utils/csv';

export function SelectedItemsFlyout() {
  const selectedItems = useSelectedItemsStore((state) => state.selectedItems);
  const unselectAll = useSelectedItemsStore((state) => state.unselectAll);

  if (selectedItems.length === 0) {
    return null;
  }

  const handleDownload = () => {
    downloadSelectedItemsCsv(selectedItems, window.location.origin);
  };

  return (
    <aside className="selected-flyout" aria-label="Selected items summary">
      <strong>{selectedItems.length} selected</strong>
      <div className="selected-flyout-actions">
        <button type="button" onClick={unselectAll}>
          Unselect all
        </button>
        <button type="button" onClick={handleDownload}>
          Download
        </button>
      </div>
    </aside>
  );
}
