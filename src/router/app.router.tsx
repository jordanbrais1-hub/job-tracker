import type { ComponentType } from 'react';
import { createBrowserRouter, type RouteObject } from 'react-router';
import AppLayout from '@/layouts/AppLayout';
import NotFoundPage from './NotFoundPage';

/** Downloads a page's code only when its route is visited. */
const lazyPage =
  (load: () => Promise<{ default: ComponentType }>) => async () => ({
    Component: (await load()).default,
  });

/** Exported separately so tests can mount the routes in a memory router. */
export const routes: RouteObject[] = [
  {
    path: '/',
    element: <AppLayout />,
    hydrateFallbackElement: <p className="p-6">Loading…</p>,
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
];

export const appRouter = createBrowserRouter(routes);
