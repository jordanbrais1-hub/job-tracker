import { Navigate, Outlet, useLocation, type Location } from 'react-router';
import PageLoader from '@/components/PageLoader';
import { useAuthStore } from '../store/auth.store';

/** Signed-in users only. Remembers the requested page to return after login. */
export const RequireAuth = () => {
  const { session, isLoading } = useAuthStore();
  const location = useLocation();

  if (isLoading) return <PageLoader />;
  if (!session) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
};

/** Signed-out users only. Also what moves the user into the app after login. */
export const GuestOnly = () => {
  const { session, isLoading, isPreparingDemo } = useAuthStore();
  const location = useLocation();
  const from = (location.state as { from?: Location } | null)?.from;

  if (isLoading) return <PageLoader />;
  if (session && !isPreparingDemo) return <Navigate to={from ?? '/'} replace />;

  return <Outlet />;
};
