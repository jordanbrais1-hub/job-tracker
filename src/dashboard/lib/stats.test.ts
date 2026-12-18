import { describe, expect, test } from 'vitest';
import { fakeApplication } from '@/test/fake-application';
import { getStats, getWeeklyApplications } from './stats';

describe('getStats', () => {
  test('counts saved jobs as not sent, and a rejection as a response', () => {
    const list = (
      ['saved', 'applied', 'applied', 'interview', 'offer', 'rejected'] as const
    ).map((status) => fakeApplication({ status }));

    expect(getStats(list)).toEqual({
      sent: 5,
      responseRate: 60,
      interviews: 1,
      offers: 1,
    });
  });

  test('has no response rate before anything is sent', () => {
    expect(getStats([fakeApplication()]).responseRate).toBeNull();
  });
});

test('weekly applications: Monday to Sunday, last 8 weeks', () => {
  const sunday = new Date(2026, 2, 15);
  const list = [
    '2026-03-15', // this week's Sunday
    '2026-03-09', // this week's Monday
    '2026-03-08', // last week's Sunday
    '2026-01-18', // one day too old
    null,
  ].map((applied_on) => fakeApplication({ status: 'applied', applied_on }));
  list.push(fakeApplication({ status: 'saved', applied_on: '2026-03-10' }));

  const weeks = getWeeklyApplications(list, sunday);

  expect(weeks.map(({ count }) => count)).toEqual([0, 0, 0, 0, 0, 0, 1, 2]);
  expect(weeks[0].start).toBe('2026-01-19');
  expect(weeks[7].start).toBe('2026-03-09');
});
