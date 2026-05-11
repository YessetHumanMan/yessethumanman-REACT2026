import { Component, type ReactNode } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ErrorBoundary } from './ErrorBoundary';

type BrokenComponentProps = {
  shouldThrow: boolean;
};

class BrokenComponent extends Component<BrokenComponentProps> {
  render(): ReactNode {
    if (this.props.shouldThrow) {
      throw new Error('Broken test component');
    }

    return <p>Working child</p>;
  }
}

describe('ErrorBoundary', () => {
  let consoleError: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleError.mockRestore();
  });

  it('renders children when there is no error', () => {
    render(
      <ErrorBoundary>
        <BrokenComponent shouldThrow={false} />
      </ErrorBoundary>
    );

    expect(screen.getByText('Working child')).toBeVisible();
  });

  it('shows fallback UI and logs error when a child throws', () => {
    render(
      <ErrorBoundary>
        <BrokenComponent shouldThrow={true} />
      </ErrorBoundary>
    );

    expect(
      screen.getByRole('heading', { name: 'Something broke' })
    ).toBeVisible();
    expect(
      screen.getByText(
        'The app caught an error and showed this fallback screen.'
      )
    ).toBeVisible();
    expect(consoleError).toHaveBeenCalled();
  });

  it('has a reset button on fallback screen', async () => {
    const user = userEvent.setup();

    render(
      <ErrorBoundary>
        <BrokenComponent shouldThrow={true} />
      </ErrorBoundary>
    );

    const button = screen.getByRole('button', { name: 'Try again' });

    expect(button).toBeVisible();
    await user.click(button);
  });
});
