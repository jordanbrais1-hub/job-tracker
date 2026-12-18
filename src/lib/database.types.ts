import type {
  Application,
  ApplicationChanges,
  NewApplication,
} from '@/applications/types/application';

/** Tells the Supabase client which tables and columns exist. */
export type Database = {
  public: {
    Tables: {
      applications: {
        Row: Application;
        Insert: NewApplication;
        Update: ApplicationChanges;
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
  };
};
