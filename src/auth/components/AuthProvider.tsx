import { useQueryClient } from '@tanstack/react-query';
import { useEffect, type PropsWithChildren } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from '../store/auth.store';

/** Copies every session change (sign in, sign out, refresh) into the auth store. */
const AuthProvider = ({ children }: PropsWithChildren) => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      const previousUserId = useAuthStore.getState().session?.user.id;

      // Never show one user's cached data to the next one.
      if (previousUserId && previousUserId !== session?.user.id) {
        queryClient.clear();
      }

      useAuthStore.getState().setSession(session);
    });

    return () => data.subscription.unsubscribe();
  }, [queryClient]);

  return children;
};

export default AuthProvider;
