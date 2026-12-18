import { useDroppable } from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { STATUS_DOTS, STATUS_LABELS } from '../lib/status-labels';
import type { Application, ApplicationStatus } from '../types/application';
import ApplicationCard from './ApplicationCard';

interface Props {
  status: ApplicationStatus;
  applications: Application[];
  isLoading: boolean;
  /** True while a dragged card is over this column. */
  isTarget: boolean;
  onAdd: (status: ApplicationStatus) => void;
  onOpen: (application: Application) => void;
}

const BoardColumn = ({
  status,
  applications,
  isLoading,
  isTarget,
  onAdd,
  onOpen,
}: Props) => {
  const { setNodeRef } = useDroppable({ id: status, data: { status } });
  const label = STATUS_LABELS[status];

  return (
    <section
      ref={setNodeRef}
      aria-label={label}
      className={cn(
        'flex min-h-[60vh] min-w-0 snap-start flex-col rounded-2xl border border-transparent bg-muted/40 p-2.5 transition-colors duration-300',
        isTarget && 'border-foreground/15 bg-muted/80',
      )}
    >
      <header className="mb-2.5 flex items-center gap-2 pl-1.5">
        <span
          className={cn('size-2 rounded-full', STATUS_DOTS[status])}
          aria-hidden
        />
        <h2 className="text-sm font-medium">{label}</h2>
        {!isLoading && (
          <span className="text-sm text-muted-foreground tabular-nums">
            {applications.length}
          </span>
        )}
        <Button
          variant="ghost"
          size="icon-sm"
          className="ml-auto text-muted-foreground"
          aria-label={`Add application to ${label}`}
          onClick={() => onAdd(status)}
        >
          <Plus aria-hidden />
        </Button>
      </header>

      {isLoading ? (
        <div className="h-20 animate-pulse rounded-xl bg-muted" />
      ) : (
        <SortableContext
          items={applications.map(({ id }) => id)}
          strategy={verticalListSortingStrategy}
        >
          <ul className="space-y-2">
            {applications.map((application) => (
              <ApplicationCard
                key={application.id}
                application={application}
                onOpen={onOpen}
              />
            ))}
          </ul>
        </SortableContext>
      )}
    </section>
  );
};

export default BoardColumn;
