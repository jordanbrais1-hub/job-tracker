import type { PropsWithChildren } from 'react';
import { Link } from 'react-router';
import LoadDemoDataButton from '@/applications/components/LoadDemoDataButton';
import { useApplications } from '@/applications/hooks/useApplications';
import type { Application } from '@/applications/types/application';
import { Button } from '@/components/ui/button';
import StatusChart from '../components/StatusChart';
import WeeklyChart from '../components/WeeklyChart';
import { getStats, getWeeklyApplications } from '../lib/stats';

const Panel = ({ title, children }: PropsWithChildren<{ title: string }>) => (
  <section className="rounded-2xl border bg-card p-5">
    <h2 className="mb-5 text-sm font-medium">{title}</h2>
    {children}
  </section>
);

const Statistics = ({ applications }: { applications: Application[] }) => {
  const stats = getStats(applications);
  const tiles = [
    { label: 'Applications sent', value: stats.sent },
    {
      label: 'Response rate',
      value: stats.responseRate === null ? '–' : `${stats.responseRate}%`,
    },
    { label: 'Interviewing', value: stats.interviews },
    { label: 'Offers', value: stats.offers },
  ];

  return (
    <div className="space-y-4">
      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {tiles.map(({ label, value }) => (
          <div key={label} className="rounded-2xl border bg-card p-5">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-2 text-3xl font-semibold tracking-tight">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Applications sent per week">
          <WeeklyChart weeks={getWeeklyApplications(applications)} />
        </Panel>
        <Panel title="Where they are now">
          <StatusChart applications={applications} />
        </Panel>
      </div>
    </div>
  );
};

/** Figures and charts calculated from the user's applications. */
const DashboardPage = () => {
  const { data: applications, isError, refetch } = useApplications();

  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold tracking-tight">Dashboard</h1>
      {applications?.length ? (
        <Statistics applications={applications} />
      ) : applications ? (
        <div className="space-y-4">
          <p className="text-muted-foreground">
            There is nothing to measure yet.{' '}
            <Link
              to="/"
              className="text-foreground underline underline-offset-4"
            >
              Add your first application
            </Link>{' '}
            or load sample data.
          </p>
          <LoadDemoDataButton />
        </div>
      ) : isError ? (
        <div role="alert" className="space-y-3 py-16 text-center">
          <p className="text-muted-foreground">
            Your statistics could not be loaded.
          </p>
          <Button variant="outline" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      ) : (
        <div className="h-28 animate-pulse rounded-2xl bg-muted" />
      )}
    </>
  );
};

export default DashboardPage;
