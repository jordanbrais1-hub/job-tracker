import { Outlet } from 'react-router';

/** Centered frame for the login and register pages. */
const AuthLayout = () => (
  <main className="grid min-h-svh place-items-center px-4 py-10">
    <div className="w-full max-w-sm animate-in duration-700 ease-out fade-in slide-in-from-bottom-4">
      <p className="mb-8 font-semibold tracking-tight">Job Tracker</p>
      <Outlet />
    </div>
  </main>
);

export default AuthLayout;
