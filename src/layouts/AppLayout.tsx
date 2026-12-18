import { ChartColumn, SquareKanban } from 'lucide-react';
import { NavLink, Outlet } from 'react-router';
import UserMenu from '@/auth/components/UserMenu';
import { cn } from '@/lib/utils';

const links = [
  { to: '/', label: 'Board', icon: SquareKanban },
  { to: '/dashboard', label: 'Dashboard', icon: ChartColumn },
];

/** Shared page frame: header with navigation, and the current page below it. */
const AppLayout = () => (
  <div className="min-h-svh">
    <header className="border-b">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-2 px-4 py-3">
        <span className="font-semibold">Job Tracker</span>
        <nav aria-label="Main" className="flex gap-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-2 rounded-md px-3 py-1.5 text-sm hover:bg-muted',
                  isActive ? 'bg-muted font-medium' : 'text-muted-foreground',
                )
              }
            >
              <Icon className="size-4" aria-hidden />
              {label}
            </NavLink>
          ))}
        </nav>
        <UserMenu />
      </div>
    </header>
    <main className="mx-auto max-w-7xl px-4 py-6">
      <Outlet />
    </main>
  </div>
);

export default AppLayout;
