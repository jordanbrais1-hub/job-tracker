import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import type { PropsWithChildren } from 'react';
import { expect, test, vi } from 'vitest';
import { fakeApplication } from '@/test/fake-application';
import * as api from '../api/applications.api';
import { useApplications, useMoveApplication } from './useApplications';

vi.mock('@/lib/supabase', () => ({ supabase: {} }));
vi.mock('../api/applications.api');

test('a move shows at once, and goes back when saving fails', async () => {
  const application = fakeApplication();
  vi.mocked(api.getApplications).mockResolvedValue([application]);
  let failRequest = () => {};
  vi.mocked(api.updateApplication).mockReturnValue(
    new Promise((_resolve, reject) => {
      failRequest = () => reject(new Error('offline'));
    }),
  );

  const queryClient = new QueryClient();
  const wrapper = ({ children }: PropsWithChildren) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  const { result } = renderHook(
    () => ({ query: useApplications(), move: useMoveApplication() }),
    { wrapper },
  );
  const status = () => result.current.query.data?.[0].status;
  await waitFor(() => expect(status()).toBe('saved'));

  await act(() => result.current.move(application, { status: 'offer' }));
  await waitFor(() => expect(status()).toBe('offer'));

  await act(async () => failRequest());
  await waitFor(() => expect(status()).toBe('saved'));
});
