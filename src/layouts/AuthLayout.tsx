import { Outlet } from 'react-router';

/** Centered frame for the login and register pages. */
const AuthLayout = () => (
  <main className="grid min-h-svh place-items-center px-4 py-10">
    <div className="w-full max-w-sm">
      <p className="mb-8 font-semibold">Job Tracker</p>
      <Outlet />
    </div>
  </main>
);

export default AuthLayout;
