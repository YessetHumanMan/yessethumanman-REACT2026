import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '../context/ThemeProvider';
import { Header } from './Header';

describe('Header', () => {
  it('shows app title and description', () => {
    render(
      <ThemeProvider>
        <Header />
      </ThemeProvider>
    );

    expect(
      screen.getByRole('heading', { name: 'Rick and Morty Search' })
    ).toBeVisible();
    expect(screen.getByText('Search characters by name.')).toBeVisible();
  });

  it('switches the application theme', async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <Header />
      </ThemeProvider>
    );

    await user.selectOptions(screen.getByLabelText(/theme/i), 'dark');

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  });
});
