import {
  DndContext,
  DragOverlay,
  MeasuringStrategy,
  type Announcements,
} from '@dnd-kit/core';
import { Plus, Search } from 'lucide-react';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useSearchParams } from 'react-router';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { CardContent, cardStyles } from '../components/ApplicationCard';
import ApplicationPanel from '../components/ApplicationPanel';
import BoardColumn from '../components/BoardColumn';
import LoadDemoDataButton from '../components/LoadDemoDataButton';
import { useApplications } from '../hooks/useApplications';
import { useBoardDrag } from '../hooks/useBoardDrag';
import { findCard, groupByStatus, searchApplications } from '../lib/board';
import { STATUS_LABELS } from '../lib/status-labels';
import {
  APPLICATION_STATUSES,
  type Application,
  type ApplicationStatus,
} from '../types/application';

interface PanelState {
  isOpen: boolean;
  application?: Application;
  status: ApplicationStatus;
}

/** The main screen: one column per status, with cards that can be dragged. */
const BoardPage = () => {
  const { data: applications = [], isPending, isError, refetch } =
    useApplications();
  const [panel, setPanel] = useState<PanelState>({
    isOpen: false,
    status: 'saved',
  });

  // The search lives in the URL, so it survives a reload and can be shared.
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const matches = searchApplications(applications, query);

  const { board, active, dndProps } = useBoardDrag(groupByStatus(matches));
  const targetStatus = active && findCard(board, active.id)?.status;

  const openNew = (status: ApplicationStatus) =>
    setPanel({ isOpen: true, status });
  const openExisting = (application: Application) =>
    setPanel({ isOpen: true, application, status: application.status });

  /** What screen readers say during a drag. */
  const nameOf = (id: string | number) =>
    applications.find((application) => application.id === id)?.company ??
    'Card';
  const columnOf = (status: ApplicationStatus) => STATUS_LABELS[status];
  const announcements: Announcements = {
    onDragStart: ({ active }) => `Picked up ${nameOf(active.id)}.`,
    onDragOver: ({ active, over }) =>
      over
        ? `${nameOf(active.id)} is over ${columnOf(over.data.current?.status)}.`
        : undefined,
    onDragEnd: ({ active, over }) =>
      over
        ? `${nameOf(active.id)} was dropped in ${columnOf(over.data.current?.status)}.`
        : `${nameOf(active.id)} was dropped.`,
    onDragCancel: ({ active }) => `${nameOf(active.id)} was not moved.`,
  };

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <h1 className="mr-auto text-2xl font-semibold tracking-tight">Board</h1>
        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <Input
            type="search"
            aria-label="Search applications"
            placeholder="Search"
            className="h-9 pl-8"
            value={query}
            onChange={({ target }) =>
              setSearchParams(target.value ? { q: target.value } : {}, {
                replace: true,
              })
            }
          />
        </div>
        <Button size="lg" onClick={() => openNew('saved')}>
          <Plus aria-hidden />
          New application
        </Button>
      </div>

      {isError ? (
        <div role="alert" className="space-y-3 py-16 text-center">
          <p className="text-muted-foreground">
            Your applications could not be loaded.
          </p>
          <Button variant="outline" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      ) : (
        <>
          {!isPending && applications.length === 0 && (
            <div className="mb-4 flex animate-in flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card p-4 duration-500 fade-in">
              <p className="text-sm text-muted-foreground">
                You have no applications yet. Add one, or load sample data to
                try the app.
              </p>
              <LoadDemoDataButton />
            </div>
          )}
          {query && applications.length > 0 && matches.length === 0 && (
            <p role="status" className="mb-4 text-sm text-muted-foreground">
              Nothing matches “{query}”.
            </p>
          )}
          <DndContext
            {...dndProps}
            accessibility={{ announcements }}
            measuring={{ droppable: { strategy: MeasuringStrategy.Always } }}
          >
            <div
              className={cn(
                '-mx-4 grid scroll-px-4 auto-cols-[minmax(15rem,1fr)] grid-flow-col gap-3 overflow-x-auto px-4 pb-4',
                // Snapping would fight the automatic scroll during a drag.
                !active && 'snap-x',
              )}
            >
              {APPLICATION_STATUSES.map((status) => (
                <BoardColumn
                  key={status}
                  status={status}
                  applications={board[status]}
                  isLoading={isPending}
                  isTarget={targetStatus === status}
                  onAdd={openNew}
                  onOpen={openExisting}
                />
              ))}
            </div>
            {createPortal(
              <DragOverlay>
                {active && (
                  <div
                    className={cn(
                      cardStyles,
                      'scale-103 rotate-2 cursor-grabbing border-foreground/25 shadow-2xl transition-transform',
                    )}
                  >
                    <CardContent application={active} />
                  </div>
                )}
              </DragOverlay>,
              document.body,
            )}
          </DndContext>
        </>
      )}

      <ApplicationPanel
        {...panel}
        onClose={() => setPanel((current) => ({ ...current, isOpen: false }))}
      />
    </>
  );
};

export default BoardPage;
