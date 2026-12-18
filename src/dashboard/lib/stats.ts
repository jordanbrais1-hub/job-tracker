import type { Application } from '@/applications/types/application';
import { addDays, toIsoDate } from '@/lib/dates';

const WEEKS = 8;

/** Headline numbers for the dashboard. */
export const getStats = (applications: Application[]) => {
  const count = (...statuses: Application['status'][]) =>
    applications.filter(({ status }) => statuses.includes(status)).length;

  const sent = applications.length - count('saved');
  // Any step after "Applied" means the company answered, even with a no.
  const answered = count('interview', 'offer', 'rejected');

  return {
    sent,
    responseRate: sent ? Math.round((answered / sent) * 100) : null,
    interviews: count('interview'),
    offers: count('offer'),
  };
};

/** Applications sent in each of the last 8 weeks, oldest first. */
export const getWeeklyApplications = (
  applications: Application[],
  today = new Date(),
) => {
  // getDay() starts on Sunday (0); weeks here start on Monday.
  const monday = addDays(today, -((today.getDay() + 6) % 7));

  return Array.from({ length: WEEKS }, (_, index) => {
    const weekStart = addDays(monday, (index - WEEKS + 1) * 7);
    const start = toIsoDate(weekStart);
    const end = toIsoDate(addDays(weekStart, 7));

    return {
      start,
      // ISO dates sort alphabetically, so they can be compared as text.
      count: applications.filter(
        ({ status, applied_on }) =>
          // A card moved back to Saved keeps its date but was not sent.
          status !== 'saved' &&
          applied_on &&
          applied_on >= start &&
          applied_on < end,
      ).length,
    };
  });
};
