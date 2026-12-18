import { toIsoDate } from '@/lib/dates';
import {
  APPLICATION_STATUSES,
  type Application,
  type ApplicationChanges,
  type ApplicationStatus,
} from '../types/application';

/** The cards of each column, already in order. */
export type Board = Record<ApplicationStatus, Application[]>;

export const groupByStatus = (applications: Application[]): Board =>
  Object.fromEntries(
    APPLICATION_STATUSES.map((status) => [
      status,
      applications
        .filter((application) => application.status === status)
        .sort((a, b) => a.sort_order - b.sort_order),
    ]),
  ) as Board;

/** Keeps the applications whose company, title or location contain the text. */
export const searchApplications = (
  applications: Application[],
  query: string,
) => {
  const text = query.trim().toLowerCase();
  if (!text) return applications;

  return applications.filter(({ company, job_title, location }) =>
    [company, job_title, location].some((value) =>
      value?.toLowerCase().includes(text),
    ),
  );
};

/** Finds which column a card is in, and its place there. */
export const findCard = (board: Board, id: string) => {
  for (const status of APPLICATION_STATUSES) {
    const index = board[status].findIndex((card) => card.id === id);
    if (index !== -1) return { status, index };
  }
  return undefined;
};

/** Returns a new board with the card at `index` of the `to` column. */
export const moveCard = (
  board: Board,
  id: string,
  to: ApplicationStatus,
  index: number,
): Board => {
  const from = findCard(board, id);
  if (!from) return board;

  const card = { ...board[from.status][from.index], status: to };
  const without: Board = {
    ...board,
    [from.status]: board[from.status].filter((other) => other.id !== id),
  };

  return { ...without, [to]: without[to].toSpliced(index, 0, card) };
};

/**
 * The sort_order for a card placed between two others. Taking the middle means
 * a move only updates the moved card, never its neighbors.
 */
export const orderBetween = (before?: Application, after?: Application) => {
  if (before && after) return (before.sort_order + after.sort_order) / 2;
  if (before) return before.sort_order + 1;
  if (after) return after.sort_order - 1;
  return 0;
};

/** What to save after dropping a card at its place in `board`. */
export const getMoveChanges = (
  board: Board,
  application: Application,
): ApplicationChanges | undefined => {
  const place = findCard(board, application.id);
  if (!place) return undefined;

  const column = board[place.status];
  const changes: ApplicationChanges = {
    status: place.status,
    sort_order: orderBetween(column[place.index - 1], column[place.index + 1]),
  };

  // Moving a card to "Applied" means the user applied today.
  if (place.status === 'applied' && !application.applied_on) {
    changes.applied_on = toIsoDate(new Date());
  }
  return changes;
};
