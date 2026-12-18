import { describe, expect, test } from 'vitest';
import { fakeApplication } from '@/test/fake-application';
import {
  findCard,
  getMoveChanges,
  groupByStatus,
  moveCard,
  searchApplications,
} from './board';

const a = fakeApplication({ id: 'a', sort_order: 1 });
const b = fakeApplication({ id: 'b', sort_order: 2 });
const c = fakeApplication({ id: 'c', sort_order: 3 });
const d = fakeApplication({ id: 'd', status: 'applied', sort_order: 5 });
const board = groupByStatus([c, d, a, b]);
const ids = (cards: { id: string }[]) => cards.map(({ id }) => id).join('');

describe('board', () => {
  test('groups cards by status, in order', () => {
    expect(ids(board.saved)).toBe('abc');
    expect(ids(board.applied)).toBe('d');
    expect(board.offer).toEqual([]);
  });

  test('moves a card inside its column, down and up', () => {
    expect(ids(moveCard(board, 'a', 'saved', 2).saved)).toBe('bca');
    expect(ids(moveCard(board, 'c', 'saved', 0).saved)).toBe('cab');
  });

  test('moves a card to another column without changing the original', () => {
    const next = moveCard(board, 'b', 'applied', 0);

    expect(ids(next.saved)).toBe('ac');
    expect(ids(next.applied)).toBe('bd');
    expect(findCard(next, 'b')).toEqual({ status: 'applied', index: 0 });
    expect(ids(board.saved)).toBe('abc');
  });

  test.each([
    ['between two cards', 1, 2.5],
    ['at the top', 0, 1],
    ['at the bottom', 2, 4],
  ])('a move %s only needs a new order for that card', (_, index, order) => {
    const moved = fakeApplication({ id: 'a', sort_order: 9 });
    const start = groupByStatus([b, c, moved]);

    expect(getMoveChanges(moveCard(start, 'a', 'saved', index), moved)).toEqual(
      { status: 'saved', sort_order: order },
    );
  });

  test('moving to Applied fills in the date, but keeps an existing one', () => {
    const next = moveCard(board, 'a', 'applied', 0);
    const dated = fakeApplication({ id: 'a', applied_on: '2026-01-05' });

    expect(getMoveChanges(next, a)?.applied_on).toMatch(/^\d{4}-\d\d-\d\d$/);
    expect(getMoveChanges(next, dated)).not.toHaveProperty('applied_on');
  });

  test('searches company, title and location, ignoring case', () => {
    const list = [
      fakeApplication({ id: 'a', company: 'Tidepool' }),
      fakeApplication({ id: 'b', location: 'Madrid' }),
    ];

    expect(ids(searchApplications(list, ' TIDE '))).toBe('a');
    expect(ids(searchApplications(list, 'madrid'))).toBe('b');
    expect(ids(searchApplications(list, ''))).toBe('ab');
  });
});
