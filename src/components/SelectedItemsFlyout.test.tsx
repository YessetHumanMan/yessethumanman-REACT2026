import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, vi } from 'vitest';
import { useSelectedItemsStore } from '../store/selectedItemsStore';
import { characters } from '../test-utils/fixtures';
import { SelectedItemsFlyout } from './SelectedItemsFlyout';

describe('SelectedItemsFlyout', () => {
  beforeEach(() => {
    useSelectedItemsStore.getState().unselectAll();
  });

  it('is hidden when there are no selected items', () => {
    render(<SelectedItemsFlyout />);

    expect(
      screen.queryByLabelText('Selected items summary')
    ).not.toBeInTheDocument();
  });

  it('shows selected count and unselects all items', async () => {
    const user = userEvent.setup();
    useSelectedItemsStore.getState().toggleItem(characters[0]);

    render(<SelectedItemsFlyout />);

    expect(screen.getByText('1 selected')).toBeVisible();

    await user.click(screen.getByRole('button', { name: /unselect all/i }));

    expect(useSelectedItemsStore.getState().selectedItems).toEqual([]);
  });

  it('downloads selected items as csv', async () => {
    const user = userEvent.setup();
    const createObjectUrl = vi
      .spyOn(URL, 'createObjectURL')
      .mockReturnValue('blob:items');
    const revokeObjectUrl = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});
    const click = vi.fn();
    const originalCreateElement = document.createElement.bind(document);

    vi.spyOn(document, 'createElement').mockImplementation((tagName) => {
      const element = originalCreateElement(tagName);

      if (tagName === 'a') {
        element.click = click;
      }

      return element;
    });

    useSelectedItemsStore.getState().toggleItem(characters[0]);
    render(<SelectedItemsFlyout />);

    await user.click(screen.getByRole('button', { name: /download/i }));

    expect(createObjectUrl).toHaveBeenCalledTimes(1);
    expect(click).toHaveBeenCalledTimes(1);
    expect(revokeObjectUrl).toHaveBeenCalledWith('blob:items');
  });
});
