import type { ApplicationStatus } from '../types/application';

/** Text shown to the user for each status. */
export const STATUS_LABELS: Record<ApplicationStatus, string> = {
  saved: 'Saved',
  applied: 'Applied',
  interview: 'Interview',
  offer: 'Offer',
  rejected: 'Rejected',
};

/** Color of the dot beside each status label. */
export const STATUS_DOTS: Record<ApplicationStatus, string> = {
  saved: 'bg-zinc-400',
  applied: 'bg-blue-400',
  interview: 'bg-amber-400',
  offer: 'bg-emerald-400',
  rejected: 'bg-rose-400',
};
