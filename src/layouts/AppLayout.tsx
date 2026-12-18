import { ChartColumn, SquareKanban } from 'lucide-react';
import { NavLink, Outlet, useLocation } from 'react-router';
import UserMenu from '@/auth/components/UserMenu';
import { cn } from '@/lib/utils';

const links = [
  { to: '/', label: 'Board', icon: SquareKanban },
  { to: '/dashboard', label: 'Dashboard', icon: ChartColumn },
];

/** Shared page frame: header with navigation, and the current page below it. */
const AppLayout = () => {
  const { pathname } = useLocation();

  return (
    <div className="min-h-svh">
      <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-3 gap-y-2 sm:gap-x-8 px-4 py-3">
          <span className="font-semibold tracking-tight">Job Tracker</span>
          <nav aria-label="Main" className="flex gap-1">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm transition-colors duration-300 hover:text-foreground',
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
      <main className="mx-auto max-w-7xl px-4 py-8">
        {/* The key restarts the entrance animation on every page change. */}
        <div
          key={pathname}
          className="animate-in duration-500 ease-out fade-in slide-in-from-bottom-3"
        >
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AppLayout;
