import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { fakeApplication } from '@/test/fake-application';
import { fakeSession, renderRoute } from '@/test/render-route';
import * as api from '../api/applications.api';

vi.mock('@/lib/supabase', () => ({ supabase: { auth: {} } }));
vi.mock('../api/applications.api');

const lumen = fakeApplication();
const tidepool = fakeApplication({
  id: 'app-2',
  company: 'Tidepool',
  status: 'interview',
});

beforeEach(() => {
  vi.resetAllMocks();
  vi.mocked(api.getApplications).mockResolvedValue([lumen, tidepool]);
});

const column = (name: string) => within(screen.getByRole('region', { name }));

describe('BoardPage', () => {
  test('puts each application in its column', async () => {
    renderRoute('/', fakeSession);

    await screen.findByText('Lumen Labs');

    expect(column('Saved').getByText('Lumen Labs')).toBeInTheDocument();
    expect(column('Interview').getByText('Tidepool')).toBeInTheDocument();
  });

  test('the search filters the cards and is kept in the URL', async () => {
    const user = userEvent.setup();
    const router = renderRoute('/', fakeSession);
    await screen.findByText('Lumen Labs');

    await user.type(screen.getByRole('searchbox'), 'tide');

    expect(screen.queryByText('Lumen Labs')).not.toBeInTheDocument();
    expect(screen.getByText('Tidepool')).toBeInTheDocument();
    expect(router.state.location.search).toBe('?q=tide');
  });

  test('creates an application in the chosen column', async () => {
    const user = userEvent.setup();
    const created = fakeApplication({
      id: 'app-3',
      company: 'Fernway',
      status: 'applied',
    });
    vi.mocked(api.createApplication).mockResolvedValue(created);
    renderRoute('/', fakeSession);
    await screen.findByText('Lumen Labs');
    vi.mocked(api.getApplications).mockResolvedValue([
      lumen,
      tidepool,
      created,
    ]);

    await user.click(
      screen.getByRole('button', { name: 'Add application to Applied' }),
    );
    const panel = within(await screen.findByRole('dialog'));
    await user.click(panel.getByRole('button', { name: 'Add application' }));
    expect(await panel.findByText('Enter the company')).toBeInTheDocument();
    expect(api.createApplication).not.toHaveBeenCalled();

    await user.type(panel.getByLabelText('Company'), 'Fernway');
    await user.type(panel.getByLabelText('Job title'), 'React Developer');
    await user.click(panel.getByRole('button', { name: 'Add application' }));

    await waitFor(() =>
      expect(api.createApplication).toHaveBeenCalledWith(
        expect.objectContaining({
          company: 'Fernway',
          job_title: 'React Developer',
          status: 'applied',
          location: null,
        }),
      ),
    );
    expect(await screen.findByText('Fernway')).toBeInTheDocument();
  });

  test('deletes after confirming', async () => {
    const user = userEvent.setup();
    vi.mocked(api.deleteApplication).mockResolvedValue();
    renderRoute('/', fakeSession);
    await user.click(await screen.findByText('Lumen Labs'));
    const panel = within(await screen.findByRole('dialog'));
    vi.mocked(api.getApplications).mockResolvedValue([tidepool]);

    await user.click(panel.getByRole('button', { name: 'Delete' }));
    expect(api.deleteApplication).not.toHaveBeenCalled();
    await user.click(panel.getByRole('button', { name: 'Confirm delete' }));

    await waitFor(() =>
      expect(api.deleteApplication).toHaveBeenCalledWith('app-1'),
    );
    await waitFor(() =>
      expect(screen.queryByText('Lumen Labs')).not.toBeInTheDocument(),
    );
  });

  test('an empty account can load the demo data', async () => {
    const user = userEvent.setup();
    vi.mocked(api.getApplications).mockResolvedValueOnce([]);
    vi.mocked(api.addSampleApplications).mockResolvedValue();
    renderRoute('/', fakeSession);

    await user.click(
      await screen.findByRole('button', { name: 'Load demo data' }),
    );

    expect(await screen.findByText('Lumen Labs')).toBeInTheDocument();
    expect(api.addSampleApplications).toHaveBeenCalledOnce();
    await waitFor(() =>
      expect(
        screen.queryByRole('button', { name: 'Load demo data' }),
      ).not.toBeInTheDocument(),
    );
  });

  test('offers to try again when loading fails', async () => {
    const user = userEvent.setup();
    vi.mocked(api.getApplications).mockRejectedValueOnce(new Error('offline'));
    renderRoute('/', fakeSession);

    await user.click(await screen.findByRole('button', { name: 'Try again' }));

    expect(await screen.findByText('Lumen Labs')).toBeInTheDocument();
  });
});
