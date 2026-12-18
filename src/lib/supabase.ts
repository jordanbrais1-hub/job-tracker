import { createClient } from '@supabase/supabase-js';
import type { Database } from './database.types';

const url = import.meta.env.VITE_SUPABASE_URL;
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!url || !publishableKey) {
  throw new Error(
    'Missing Supabase settings. Copy .env.example to .env and fill it in.',
  );
}

/** Shared Supabase client. It saves the session and refreshes it by itself. */
export const supabase = createClient<Database>(url, publishableKey);
