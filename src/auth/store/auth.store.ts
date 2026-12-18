import type { Session } from '@supabase/supabase-js';
import { create } from 'zustand';

interface AuthState {
  session: Session | null;
  /** True until Supabase reports whether there is a saved session. */
  isLoading: boolean;
  /** True while a new demo account is being created and filled. */
  isPreparingDemo: boolean;
  setSession: (session: Session | null) => void;
  setIsPreparingDemo: (isPreparingDemo: boolean) => void;
}

/** Holds the current session. Only AuthProvider changes the session. */
export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  isLoading: true,
  isPreparingDemo: false,
  setSession: (session) => set({ session, isLoading: false }),
  setIsPreparingDemo: (isPreparingDemo) => set({ isPreparingDemo }),
}));
