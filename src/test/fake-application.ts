import type { Application } from '@/applications/types/application';

/** A complete application; pass only the fields a test cares about. */
export const fakeApplication = (
  fields: Partial<Application> = {},
): Application => ({
  id: 'app-1',
  user_id: 'user-1',
  company: 'Lumen Labs',
  job_title: 'Frontend Developer',
  status: 'saved',
  sort_order: 0,
  job_url: null,
  location: null,
  salary: null,
  notes: null,
  applied_on: null,
  created_at: '2026-01-01T00:00:00Z',
  updated_at: '2026-01-01T00:00:00Z',
  ...fields,
});
