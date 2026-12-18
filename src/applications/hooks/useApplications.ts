import {
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
} from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  addSampleApplications,
  createApplication,
  deleteApplication,
  getApplications,
  updateApplication,
} from '../api/applications.api';
import { groupByStatus, orderBetween } from '../lib/board';
import { toRow, type ApplicationValues } from '../schemas/application.schema';
import type { Application, ApplicationChanges } from '../types/application';

const KEY = ['applications'];

const editCache = (
  queryClient: QueryClient,
  edit: (applications: Application[]) => Application[],
) =>
  queryClient.setQueryData<Application[]>(KEY, (applications) =>
    edit(applications ?? []),
  );

/** Reloads from the server, but only after the last of several quick changes. */
const syncWhenIdle = (queryClient: QueryClient) => {
  if (queryClient.isMutating({ mutationKey: KEY }) === 1) {
    queryClient.invalidateQueries({ queryKey: KEY });
  }
};

export const useApplications = () =>
  useQuery({ queryKey: KEY, queryFn: getApplications });

/** Adds the sample applications to the signed-in user's account. */
export const useLoadDemoData = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: KEY,
    mutationFn: addSampleApplications,
    // Returning the promise keeps the button disabled until the cards show.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }),
    onError: () =>
      toast.error('Could not load the demo data. Please try again.'),
  });
};

/** Creates or edits an application. Waits for the server before showing it. */
export const useSaveApplication = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: KEY,
    mutationFn: ({
      application,
      values,
    }: {
      application?: Application;
      values: ApplicationValues;
    }) => {
      const row: ReturnType<typeof toRow> & { sort_order?: number } =
        toRow(values);

      // New cards, and cards that change column, go to the top.
      if (application?.status !== values.status) {
        const cached = queryClient.getQueryData<Application[]>(KEY) ?? [];
        const [first] = groupByStatus(cached)[values.status];
        row.sort_order = orderBetween(undefined, first);
      }

      return application
        ? updateApplication(application.id, row)
        : createApplication(row);
    },
    onSuccess: (saved) =>
      editCache(queryClient, (applications) => [
        ...applications.filter(({ id }) => id !== saved.id),
        saved,
      ]),
    onSettled: () => syncWhenIdle(queryClient),
  });
};

/**
 * Optimistic move: the cache changes first and the request follows. If it
 * fails, the card goes back to where it was.
 */
export const useMoveApplication = () => {
  const queryClient = useQueryClient();
  const { mutate } = useMutation({
    mutationKey: KEY,
    // Same scope = one at a time, so quick moves are saved in order.
    scope: { id: 'move-application' },
    mutationFn: ({
      previous,
      changes,
    }: {
      previous: Application;
      changes: ApplicationChanges;
    }) => updateApplication(previous.id, changes),
    onError: (_error, { previous }) => {
      editCache(queryClient, (applications) =>
        applications.map((other) =>
          other.id === previous.id ? previous : other,
        ),
      );
      toast.error(`Could not move ${previous.company}. Please try again.`);
    },
    onSettled: () => syncWhenIdle(queryClient),
  });

  return async (previous: Application, changes: ApplicationChanges) => {
    // A reload already on its way would overwrite the move with old data.
    await queryClient.cancelQueries({ queryKey: KEY });
    editCache(queryClient, (applications) =>
      applications.map((other) =>
        other.id === previous.id ? { ...other, ...changes } : other,
      ),
    );
    mutate({ previous, changes });
  };
};

/** Optimistic delete: the card comes back if the request fails. */
export const useDeleteApplication = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: KEY,
    mutationFn: (application: Application) => deleteApplication(application.id),
    onMutate: async (application) => {
      await queryClient.cancelQueries({ queryKey: KEY });
      editCache(queryClient, (applications) =>
        applications.filter(({ id }) => id !== application.id),
      );
    },
    onSuccess: (_data, { company }) => toast.success(`${company} deleted`),
    onError: (_error, application) => {
      editCache(queryClient, (applications) => [...applications, application]);
      toast.error(`Could not delete ${application.company}. Please try again.`);
    },
    onSettled: () => syncWhenIdle(queryClient),
  });
};
