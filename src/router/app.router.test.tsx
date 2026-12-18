import { act, screen } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';
import { useAuthStore } from '@/auth/store/auth.store';
import { fakeSession, renderRoute } from '@/test/render-route';

vi.mock('@/lib/supabase', () => ({ supabase: { auth: {} } }));
vi.mock('@/applications/api/applications.api', () => ({
  getApplications: async () => [],
}));

const findPage = (name: string) =>
  screen.findByRole('heading', { level: 1, name });

describe('app routes', () => {
  test.each([
    ['/', 'Board'],
    ['/dashboard', 'Dashboard'],
    ['/does-not-exist', 'Page not found'],
  ])('signed in: %s shows the "%s" page', async (path, heading) => {
    renderRoute(path, fakeSession);

    expect(await findPage(heading)).toBeInTheDocument();
  });

  test.each(['/', '/dashboard'])('signed out: %s goes to login', async (path) => {
    const router = renderRoute(path, null);

    expect(await findPage('Log in')).toBeInTheDocument();
    expect(router.state.location.pathname).toBe('/login');
  });

  test('after login, returns to the page that was requested', async () => {
    const router = renderRoute('/dashboard', null);
    await findPage('Log in');

    act(() => useAuthStore.getState().setSession(fakeSession));

    expect(await findPage('Dashboard')).toBeInTheDocument();
    expect(router.state.location.pathname).toBe('/dashboard');
  });

  test('signed in: /login goes to the board', async () => {
    renderRoute('/login', fakeSession);

    expect(await findPage('Board')).toBeInTheDocument();
  });

  test('the board has one column per status', async () => {
    renderRoute('/', fakeSession);

    const columns = await screen.findAllByRole('heading', { level: 2 });

    expect(columns.map((column) => column.textContent)).toEqual([
      'Saved',
      'Applied',
      'Interview',
      'Offer',
      'Rejected',
    ]);
  });
});
