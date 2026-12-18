import type { Session } from '@supabase/supabase-js';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { useAuthStore } from '@/auth/store/auth.store';
import { routes } from '@/router/app.router';

/** Only the session fields the app reads. */
export const fakeSession = {
  user: { id: 'user-1', email: 'ana@example.com', is_anonymous: false },
} as Session;

/** Opens the app at a path, signed in or out. */
export const renderRoute = (path: string, session: Session | null) => {
  useAuthStore.setState({ session, isLoading: false, isPreparingDemo: false });
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
  return router;
};
