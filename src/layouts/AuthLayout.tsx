import { Outlet } from 'react-router';

/** Centered frame for the login and register pages. */
const AuthLayout = () => (
  <main className="grid min-h-svh place-items-center px-4 py-10">
    <div className="w-full max-w-sm animate-in duration-700 ease-out fade-in slide-in-from-bottom-4">
      <p className="mb-1 font-semibold tracking-tight">Job Tracker</p>
      <p className="mb-10 text-sm text-muted-foreground">
        Every application, from saved to offer.
      </p>
      <Outlet />
    </div>
  </main>
);

export default AuthLayout;
