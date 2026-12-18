import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { addSampleApplications } from '@/applications/api/applications.api';
import { renderRoute } from '@/test/render-route';

const auth = vi.hoisted(() => ({
  signInWithPassword: vi.fn(),
  signInAnonymously: vi.fn(),
  signUp: vi.fn(),
}));
vi.mock('@/lib/supabase', () => ({ supabase: { auth } }));
vi.mock('@/applications/api/applications.api');

beforeEach(() => {
  vi.resetAllMocks();
});

describe('LoginPage', () => {
  test('shows validation errors without calling the server', async () => {
    const user = userEvent.setup();
    renderRoute('/login', null);

    await user.click(await screen.findByRole('button', { name: 'Log in' }));

    expect(await screen.findByText('Enter a valid email')).toBeInTheDocument();
    expect(screen.getByText('Enter your password')).toBeInTheDocument();
    expect(auth.signInWithPassword).not.toHaveBeenCalled();
  });

  test('sends the credentials and shows the server error', async () => {
    const user = userEvent.setup();
    auth.signInWithPassword.mockResolvedValue({
      error: { message: 'Invalid login credentials' },
    });
    renderRoute('/login', null);

    await user.type(await screen.findByLabelText('Email'), 'ana@example.com');
    await user.type(screen.getByLabelText('Password'), 'wrong-password');
    await user.click(screen.getByRole('button', { name: 'Log in' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Invalid login credentials',
    );
    expect(auth.signInWithPassword).toHaveBeenCalledWith({
      email: 'ana@example.com',
      password: 'wrong-password',
    });
  });

  test('the demo button signs in anonymously and adds sample data', async () => {
    const user = userEvent.setup();
    auth.signInAnonymously.mockResolvedValue({ error: null });
    vi.mocked(addSampleApplications).mockResolvedValue();
    renderRoute('/login', null);

    await user.click(await screen.findByRole('button', { name: 'Try demo' }));

    expect(auth.signInAnonymously).toHaveBeenCalledOnce();
    await vi.waitFor(() => expect(addSampleApplications).toHaveBeenCalledOnce());
  });
});

describe('RegisterPage', () => {
  const fillForm = async (password: string, confirmPassword: string) => {
    const user = userEvent.setup();
    renderRoute('/register', null);
    await user.type(await screen.findByLabelText('Email'), 'ana@example.com');
    await user.type(screen.getByLabelText('Password'), password);
    await user.type(screen.getByLabelText('Confirm password'), confirmPassword);
    await user.click(screen.getByRole('button', { name: 'Create account' }));
  };

  test('rejects passwords that do not match', async () => {
    await fillForm('password-1', 'password-2');

    expect(
      await screen.findByText('The passwords do not match'),
    ).toBeInTheDocument();
    expect(auth.signUp).not.toHaveBeenCalled();
  });

  test('asks the user to confirm their email', async () => {
    auth.signUp.mockResolvedValue({ data: { session: null }, error: null });

    await fillForm('password-1', 'password-1');

    expect(
      await screen.findByRole('heading', { name: 'Check your email' }),
    ).toBeInTheDocument();
  });
});
