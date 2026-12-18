/** Formats a date as YYYY-MM-DD in the user's own time zone. */
export const toIsoDate = (date: Date) => {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
};

/** Returns a new date moved by a number of days (negative goes back). */
export const addDays = (date: Date, days: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

const shortDate = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
});

/** Turns "2026-03-09" into "Mar 9". */
export const formatShortDate = (isoDate: string) =>
  // The time part makes it local midnight; without it the day can shift.
  shortDate.format(new Date(`${isoDate}T00:00`));
