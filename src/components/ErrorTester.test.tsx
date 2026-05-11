import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ErrorBoundary } from './ErrorBoundary';
import { ErrorTester } from './ErrorTester';

describe('ErrorTester', () => {
  let consoleError: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleError.mockRestore();
  });

  it('throws test error and shows error boundary fallback', async () => {
    const user = userEvent.setup();

    render(
      <ErrorBoundary>
        <ErrorTester />
      </ErrorBoundary>
    );

    await user.click(screen.getByRole('button', { name: 'Test Error' }));

    expect(
      screen.getByRole('heading', { name: 'Something broke' })
    ).toBeVisible();
    expect(consoleError).toHaveBeenCalled();
  });
});
