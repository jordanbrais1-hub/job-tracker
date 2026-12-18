import {
  defaultAnimateLayoutChanges,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { CalendarDays, MapPin } from 'lucide-react';
import { formatShortDate } from '@/lib/dates';
import { cn } from '@/lib/utils';
import type { Application } from '../types/application';

/** How a card looks. Also used for the copy that follows the pointer. */
export const CardContent = ({ application }: { application: Application }) => (
  <span className="block space-y-2.5">
    <span className="block">
      <span className="block truncate font-medium">{application.company}</span>
      <span className="block truncate text-muted-foreground">
        {application.job_title}
      </span>
    </span>
    {(application.location || application.applied_on) && (
      <span className="flex items-center gap-3 text-xs text-muted-foreground">
        {application.location && (
          <span className="flex min-w-0 items-center gap-1">
            <MapPin className="size-3 shrink-0" aria-hidden />
            <span className="truncate">{application.location}</span>
          </span>
        )}
        {application.applied_on && (
          <span className="flex shrink-0 items-center gap-1">
            <CalendarDays className="size-3" aria-hidden />
            {formatShortDate(application.applied_on)}
          </span>
        )}
      </span>
    )}
  </span>
);

export const cardStyles =
  'block w-full cursor-grab rounded-xl border bg-card p-3.5 text-left text-sm shadow-sm';

interface Props {
  application: Application;
  onOpen: (application: Application) => void;
}

/** A card on the board: click or Enter opens it, dragging or Space moves it. */
const ApplicationCard = ({ application, onOpen }: Props) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: application.id,
    data: { status: application.status },
    // Also slide the other cards when one is added, deleted or filtered out.
    animateLayoutChanges: (args) =>
      defaultAnimateLayoutChanges({ ...args, wasDragging: true }),
  });

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
    >
      <button
        ref={setActivatorNodeRef}
        type="button"
        {...attributes}
        {...listeners}
        onClick={() => onOpen(application)}
        className={cn(
          cardStyles,
          'animate-in touch-manipulation transition-[border-color,background-color,opacity] duration-300 outline-none select-none fade-in zoom-in-95 hover:border-foreground/25 focus-visible:ring-3 focus-visible:ring-ring/50',
          isDragging && 'border-dashed opacity-35',
        )}
      >
        <CardContent application={application} />
      </button>
    </li>
  );
};

export default ApplicationCard;
