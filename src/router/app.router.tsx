import type { ComponentType } from 'react';
import { createBrowserRouter, type RouteObject } from 'react-router';
import { GuestOnly, RequireAuth } from '@/auth/components/RouteGuards';
import PageLoader from '@/components/PageLoader';
import AppLayout from '@/layouts/AppLayout';
import AuthLayout from '@/layouts/AuthLayout';
import NotFoundPage from './NotFoundPage';

/** Downloads a page's code only when its route is visited. */
const lazyPage =
  (load: () => Promise<{ default: ComponentType }>) => async () => ({
    Component: (await load()).default,
  });

/** Exported separately so tests can mount the routes in a memory router. */
export const routes: RouteObject[] = [
  {
    element: <GuestOnly />,
    hydrateFallbackElement: <PageLoader />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: 'login',
            lazy: lazyPage(() => import('@/auth/pages/LoginPage')),
          },
          {
            path: 'register',
            lazy: lazyPage(() => import('@/auth/pages/RegisterPage')),
          },
        ],
      },
    ],
  },
  {
    element: <RequireAuth />,
    hydrateFallbackElement: <PageLoader />,
    children: [
      {
        path: '/',
        element: <AppLayout />,
        children: [
          {
            index: true,
            lazy: lazyPage(() => import('@/applications/pages/BoardPage')),
          },
          {
            path: 'dashboard',
            lazy: lazyPage(() => import('@/dashboard/pages/DashboardPage')),
          },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
];

export const appRouter = createBrowserRouter(routes);
