import { STATUS_LABELS } from '@/applications/lib/status-labels';
import {
  APPLICATION_STATUSES,
  type Application,
} from '@/applications/types/application';

/** One bar per status with how many applications are there now. */
const StatusChart = ({ applications }: { applications: Application[] }) => {
  const rows = APPLICATION_STATUSES.map((status) => ({
    status,
    count: applications.filter((item) => item.status === status).length,
  }));
  const max = Math.max(1, ...rows.map(({ count }) => count));

  return (
    <ul className="space-y-4">
      {rows.map(({ status, count }, index) => (
        <li
          key={status}
          className="group grid grid-cols-[5rem_1fr_2rem] items-center gap-3 text-sm"
        >
          <span className="text-muted-foreground">{STATUS_LABELS[status]}</span>
          <div className="h-4" aria-hidden>
            <div
              className="h-full origin-left animate-grow-x rounded-r bg-chart-1 transition-opacity group-hover:opacity-80"
              style={{
                width: `${(count / max) * 100}%`,
                animationDelay: `${index * 60}ms`,
              }}
            />
          </div>
          <span className="text-right tabular-nums">{count}</span>
        </li>
      ))}
    </ul>
  );
};

export default StatusChart;
