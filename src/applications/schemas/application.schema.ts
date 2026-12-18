import { z } from 'zod';
import {
  APPLICATION_STATUSES,
  type Application,
  type ApplicationStatus,
} from '../types/application';

const requiredText = (message: string) =>
  z.string().trim().min(1, message).max(120, 'Use at most 120 characters');

export const applicationSchema = z.object({
  company: requiredText('Enter the company'),
  job_title: requiredText('Enter the job title'),
  status: z.enum(APPLICATION_STATUSES),
  job_url: z.union([
    z.literal(''),
    z.url({
      protocol: /^https?$/,
      error: 'Enter a full link, starting with https://',
    }),
  ]),
  location: z.string().trim(),
  salary: z.string().trim(),
  applied_on: z.string(),
  notes: z.string().trim(),
});

export type ApplicationValues = z.infer<typeof applicationSchema>;

/** Form values for an existing application, or for a new one. */
export const toFormValues = (
  status: ApplicationStatus,
  application?: Application,
): ApplicationValues => ({
  company: application?.company ?? '',
  job_title: application?.job_title ?? '',
  status: application?.status ?? status,
  job_url: application?.job_url ?? '',
  location: application?.location ?? '',
  salary: application?.salary ?? '',
  applied_on: application?.applied_on ?? '',
  notes: application?.notes ?? '',
});

/** The database stores empty optional fields as null. */
export const toRow = (values: ApplicationValues) => ({
  ...values,
  job_url: values.job_url || null,
  location: values.location || null,
  salary: values.salary || null,
  applied_on: values.applied_on || null,
  notes: values.notes || null,
});
