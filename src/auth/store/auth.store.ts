import type { Session } from '@supabase/supabase-js';
import { create } from 'zustand';

interface AuthState {
  session: Session | null;
  /** True until Supabase reports whether there is a saved session. */
  isLoading: boolean;
  setSession: (session: Session | null) => void;
}

/** Holds the current session. Only AuthProvider writes to it. */
export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  isLoading: true,
  setSession: (session) => set({ session, isLoading: false }),
}));
