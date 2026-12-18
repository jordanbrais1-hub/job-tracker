/** Every stage an application can be in, in board order. */
export const APPLICATION_STATUSES = [
  'saved',
  'applied',
  'interview',
  'offer',
  'rejected',
] as const;

export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

/** One row of the `applications` table. Dates are ISO strings. */
export type Application = {
  id: string;
  user_id: string;
  company: string;
  job_title: string;
  status: ApplicationStatus;
  sort_order: number;
  job_url: string | null;
  location: string | null;
  salary: string | null;
  notes: string | null;
  applied_on: string | null;
  created_at: string;
  updated_at: string;
};

export type NewApplication = Pick<Application, 'company' | 'job_title'> &
  Partial<Application>;
export type ApplicationChanges = Partial<Application>;
