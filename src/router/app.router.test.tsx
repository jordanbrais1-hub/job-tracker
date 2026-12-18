import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, test } from 'vitest';
import { routes } from './app.router';

const renderAt = (path: string) =>
  render(
    <RouterProvider
      router={createMemoryRouter(routes, { initialEntries: [path] })}
    />,
  );

describe('app routes', () => {
  test.each([
    ['/', 'Board'],
    ['/dashboard', 'Dashboard'],
    ['/does-not-exist', 'Page not found'],
  ])('%s shows the "%s" page', async (path, heading) => {
    renderAt(path);

    expect(
      await screen.findByRole('heading', { level: 1, name: heading }),
    ).toBeInTheDocument();
  });

  test('the board has one column per status', async () => {
    renderAt('/');

    const columns = await screen.findAllByRole('heading', { level: 2 });

    expect(columns.map((column) => column.textContent)).toEqual([
      'Saved',
      'Applied',
      'Interview',
      'Offer',
      'Rejected',
    ]);
  });
});
