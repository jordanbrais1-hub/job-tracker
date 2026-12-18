import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { RouterProvider } from 'react-router';
import { Toaster } from 'sonner';
import AuthProvider from './auth/components/AuthProvider';
import { appRouter } from './router/app.router';

/** Shared React Query client: caches server data for the whole app. */
const queryClient = new QueryClient({
  defaultOptions: {
    // Data is considered fresh for 1 minute unless a query says otherwise.
    queries: { staleTime: 1000 * 60 },
  },
});

/** Root component: sets up data fetching, the session and the router. */
const JobTrackerApp = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <RouterProvider router={appRouter} />
    </AuthProvider>
    <Toaster
      theme="dark"
      position="bottom-center"
      toastOptions={{
        style: {
          fontFamily: 'inherit',
          background: 'var(--popover)',
          borderColor: 'var(--border)',
        },
      }}
    />
    <ReactQueryDevtools initialIsOpen={false} />
  </QueryClientProvider>
);

export default JobTrackerApp;
