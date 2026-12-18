import { addDays, toIsoDate } from '@/lib/dates';
import type { NewApplication } from '../types/application';

/** Invented applications for a new demo account, dated relative to today. */
export const getSampleApplications = (today = new Date()): NewApplication[] => {
  const daysAgo = (days: number) => toIsoDate(addDays(today, -days));

  // Every row needs the same keys: Supabase sends null for the missing ones.
  return [
    {
      company: 'Lumen Labs',
      job_title: 'Frontend Developer',
      status: 'saved' as const,
      location: 'Remote',
      salary: '$55k – $65k',
      notes: 'Small team. They use React and TypeScript.',
      applied_on: null,
    },
    {
      company: 'Fernway',
      job_title: 'React Developer',
      status: 'saved' as const,
      location: 'Madrid',
      salary: null,
      notes: null,
      applied_on: null,
    },
    {
      company: 'Orbit Health',
      job_title: 'Junior Web Developer',
      status: 'applied' as const,
      location: 'Remote',
      salary: '$48k',
      notes: 'Sent my portfolio and a short cover letter.',
      applied_on: daysAgo(3),
    },
    {
      company: 'Blue Harbor',
      job_title: 'UI Engineer',
      status: 'applied' as const,
      location: 'Lisbon',
      salary: null,
      notes: null,
      applied_on: daysAgo(9),
    },
    {
      company: 'Tidepool',
      job_title: 'Frontend Engineer',
      status: 'interview' as const,
      location: 'Hybrid, Barcelona',
      salary: '$60k',
      notes: 'Technical interview next. Review hooks and testing.',
      applied_on: daysAgo(16),
    },
    {
      company: 'Kestrel Bank',
      job_title: 'Software Developer',
      status: 'interview' as const,
      location: 'San José',
      salary: null,
      notes: null,
      applied_on: daysAgo(18),
    },
    {
      company: 'Mosaic Maps',
      job_title: 'React Developer',
      status: 'offer' as const,
      location: 'Remote',
      salary: '$62k',
      notes: 'They answer my questions on Friday.',
      applied_on: daysAgo(31),
    },
    {
      company: 'Quillworks',
      job_title: 'Full Stack Developer',
      status: 'rejected' as const,
      location: 'Berlin',
      salary: null,
      notes: 'They wanted more backend experience.',
      applied_on: daysAgo(38),
    },
  ].map((application, index) => ({ ...application, sort_order: index }));
};
