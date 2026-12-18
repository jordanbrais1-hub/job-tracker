import { STATUS_LABELS } from '../lib/status-labels';
import { APPLICATION_STATUSES } from '../types/application';

/** The main screen: one column per application status. */
const BoardPage = () => (
  <>
    <h1 className="mb-4 text-2xl font-semibold">Board</h1>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {APPLICATION_STATUSES.map((status) => (
        <section key={status} className="min-h-48 rounded-lg bg-muted p-3">
          <h2 className="text-sm font-medium">{STATUS_LABELS[status]}</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            No applications yet
          </p>
        </section>
      ))}
    </div>
  </>
);

export default BoardPage;
