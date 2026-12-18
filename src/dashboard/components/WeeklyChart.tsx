import { formatShortDate } from '@/lib/dates';
import { cn } from '@/lib/utils';

interface Props {
  weeks: { start: string; count: number }[];
}

/** Columns with the applications sent each week. */
const WeeklyChart = ({ weeks }: Props) => {
  const max = Math.max(1, ...weeks.map(({ count }) => count));

  return (
    <ol className="flex h-52 gap-1">
      {weeks.map(({ start, count }, index) => (
        <li
          key={start}
          className="group flex min-w-0 flex-1 flex-col text-center text-xs text-muted-foreground"
        >
          <span className="sr-only">
            Week of {formatShortDate(start)}: {count}
          </span>
          <div
            className="flex grow flex-col items-center justify-end border-b"
            aria-hidden
          >
            {count > 0 && (
              <>
                <span className="mb-1 text-foreground tabular-nums">
                  {count}
                </span>
                <div
                  className="w-6 max-w-full origin-bottom animate-grow-y rounded-t bg-chart-1 transition-opacity group-hover:opacity-80"
                  style={{
                    height: `${(count / max) * 80}%`,
                    animationDelay: `${index * 50}ms`,
                  }}
                />
              </>
            )}
          </div>
          <span
            className={cn(
              'flex justify-center pt-2 whitespace-nowrap',
              // Phones only have room for every second label.
              index % 2 === 0 && 'max-sm:invisible',
            )}
            aria-hidden
          >
            {formatShortDate(start)}
          </span>
        </li>
      ))}
    </ol>
  );
};

export default WeeklyChart;
