'use client';

import { useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { useSelectedItemsStore } from '../store/selectedItemsStore';

export function SelectedItemsFlyout() {
  const t = useTranslations('results');
  const selectedItems = useSelectedItemsStore((state) => state.selectedItems);
  const unselectAll = useSelectedItemsStore((state) => state.unselectAll);

  const downloadUrl = useMemo(() => {
    const ids = selectedItems.map((item) => item.id).join(',');

    return `/api/csv?ids=${encodeURIComponent(ids)}`;
  }, [selectedItems]);

  if (selectedItems.length === 0) {
    return null;
  }

  return (
    <aside className="selected-flyout" aria-label="Selected items summary">
      <strong>
        {selectedItems.length} {t('selected')}
      </strong>
      <div className="selected-flyout-actions">
        <button type="button" onClick={unselectAll}>
          {t('unselectAll')}
        </button>
        <a className="secondary-button" href={downloadUrl}>
          {t('download')}
        </a>
      </div>
    </aside>
  );
}
