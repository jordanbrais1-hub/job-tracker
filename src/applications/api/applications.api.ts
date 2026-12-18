import { supabase } from '@/lib/supabase';
import { getSampleApplications } from '../lib/sample-applications';
import type { ApplicationChanges, NewApplication } from '../types/application';

// No user filter needed: row level security only returns the user's own rows.

export const getApplications = async () => {
  const { data } = await supabase
    .from('applications')
    .select('*')
    .throwOnError();
  return data;
};

export const createApplication = async (application: NewApplication) => {
  const { data } = await supabase
    .from('applications')
    .insert(application)
    .select()
    .single()
    .throwOnError();
  return data;
};

export const updateApplication = async (
  id: string,
  changes: ApplicationChanges,
) => {
  const { data } = await supabase
    .from('applications')
    .update(changes)
    .eq('id', id)
    .select()
    .single()
    .throwOnError();
  return data;
};

export const deleteApplication = async (id: string) => {
  await supabase.from('applications').delete().eq('id', id).throwOnError();
};

/** Fills a new demo account. */
export const addSampleApplications = async () => {
  await supabase
    .from('applications')
    .insert(getSampleApplications())
    .throwOnError();
};
