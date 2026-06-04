import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

vi.mock('../utils/image', async () => {
  const actual = await vi.importActual<typeof import('../utils/image')>('../utils/image');

  return {
    ...actual,
    fileToBase64: vi.fn(() => Promise.resolve('data:image/png;base64,test')),
  };
});

async function fillValidForm(prefix: 'uc' | 'rhf') {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText('Name'), 'John');
  await user.clear(screen.getByLabelText('Age'));
  await user.type(screen.getByLabelText('Age'), '30');
  await user.type(screen.getByLabelText('Email'), 'john@example.com');
  await user.selectOptions(screen.getByLabelText('Gender'), 'Male');
  await user.upload(
    screen.getByLabelText('Image'),
    new File(['image'], 'photo.png', { type: 'image/png' })
  );
  await user.type(screen.getByLabelText('Password'), 'Aa1!aaaa');
  await user.type(screen.getByLabelText('Confirm password'), 'Aa1!aaaa');
  await user.type(screen.getByLabelText('Country'), 'Kazakhstan');
  await user.click(screen.getByLabelText('Accept Terms and Conditions'));

  await waitFor(() => {
    expect(screen.getByLabelText(`${prefix === 'uc' ? 'Uncontrolled' : 'React Hook Form'} profile form`)).toBeTruthy();
  });
}

describe('React Forms app', () => {
  it('opens and closes reusable modal with escape and outside click', async () => {
    const user = userEvent.setup();
    render(<App />);

    const opener = screen.getByRole('button', { name: /open uncontrolled form/i });
    await user.click(opener);

    expect(screen.getByRole('dialog', { name: /uncontrolled profile form/i })).toBeVisible();
    expect(screen.getByLabelText('Name')).toHaveFocus();

    await user.keyboard('{Escape}');

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(opener).toHaveFocus();

    await user.click(screen.getByRole('button', { name: /open react hook form/i }));
    await user.click(screen.getByRole('dialog').parentElement ?? screen.getByRole('dialog'));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('validates uncontrolled form only on submit and stores submission', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /open uncontrolled form/i }));
    expect(screen.queryByText(/name must start/i)).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /submit uncontrolled/i }));
    expect(await screen.findByText(/name is required/i)).toBeVisible();

    await user.clear(screen.getByLabelText('Name'));
    await fillValidForm('uc');
    await user.click(screen.getByRole('button', { name: /submit uncontrolled/i }));

    expect(await screen.findByText('John')).toBeVisible();
    expect(screen.getByText('uncontrolled')).toBeVisible();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByAltText('John profile')).toHaveAttribute('src', 'data:image/png;base64,test');
  });

  it('uses React Hook Form live validation and disabled submit state', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /open react hook form/i }));
    const submitButton = screen.getByRole('button', { name: /submit react hook form/i });

    expect(submitButton).toBeDisabled();
    await user.type(screen.getByLabelText('Name'), 'john');
    expect(await screen.findByText(/uppercase letter/i)).toBeVisible();

    await user.clear(screen.getByLabelText('Name'));
    await fillValidForm('rhf');

    await waitFor(() => expect(submitButton).toBeEnabled());
    await user.click(submitButton);

    expect(await screen.findByText('react-hook-form')).toBeVisible();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
