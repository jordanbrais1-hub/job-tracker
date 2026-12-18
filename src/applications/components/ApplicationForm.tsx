import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import FormField from '@/components/FormField';
import { Button } from '@/components/ui/button';
import { fieldStyles } from '@/components/ui/field';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import {
  useDeleteApplication,
  useSaveApplication,
} from '../hooks/useApplications';
import { STATUS_LABELS } from '../lib/status-labels';
import {
  applicationSchema,
  toFormValues,
  type ApplicationValues,
} from '../schemas/application.schema';
import {
  APPLICATION_STATUSES,
  type Application,
  type ApplicationStatus,
} from '../types/application';

interface Props {
  /** The application to edit. Without it, the form creates a new one. */
  application?: Application;
  status: ApplicationStatus;
  onDone: () => void;
}

const ApplicationForm = ({ application, status, onDone }: Props) => {
  const save = useSaveApplication();
  const remove = useDeleteApplication();
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ApplicationValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: toFormValues(status, application),
  });

  const onSubmit = (values: ApplicationValues) =>
    save.mutate({ application, values }, { onSuccess: onDone });

  const onDelete = () => {
    if (!application) return;
    if (!isConfirmingDelete) return setIsConfirmingDelete(true);
    remove.mutate(application);
    onDone();
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="flex grow flex-col gap-5"
    >
      <FormField
        id="company"
        label="Company"
        autoComplete="off"
        error={errors.company?.message}
        {...register('company')}
      />
      <FormField
        id="job-title"
        label="Job title"
        autoComplete="off"
        error={errors.job_title?.message}
        {...register('job_title')}
      />
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <select
            id="status"
            className={cn(fieldStyles, 'h-8')}
            {...register('status')}
          >
            {APPLICATION_STATUSES.map((option) => (
              <option key={option} value={option}>
                {STATUS_LABELS[option]}
              </option>
            ))}
          </select>
        </div>
        <FormField
          id="applied-on"
          label="Applied on"
          type="date"
          {...register('applied_on')}
        />
        <FormField id="location" label="Location" {...register('location')} />
        <FormField id="salary" label="Salary" {...register('salary')} />
      </div>
      <FormField
        id="job-url"
        label="Job link"
        type="url"
        placeholder="https://"
        error={errors.job_url?.message}
        {...register('job_url')}
      />
      <div className="space-y-2">
        <Label htmlFor="notes">Notes</Label>
        <textarea
          id="notes"
          rows={5}
          className={cn(fieldStyles, 'resize-none py-2')}
          {...register('notes')}
        />
      </div>

      {save.isError && (
        <p role="alert" className="text-sm text-destructive">
          Could not save the application. Please try again.
        </p>
      )}

      <footer className="mt-auto flex items-center gap-2 pt-2">
        {application && (
          <Button type="button" variant="destructive" size="lg" onClick={onDelete}>
            {isConfirmingDelete ? 'Confirm delete' : 'Delete'}
          </Button>
        )}
        <Button
          type="submit"
          size="lg"
          className="ml-auto"
          disabled={save.isPending}
        >
          {save.isPending
            ? 'Saving…'
            : application
              ? 'Save changes'
              : 'Add application'}
        </Button>
      </footer>
    </form>
  );
};

export default ApplicationForm;
