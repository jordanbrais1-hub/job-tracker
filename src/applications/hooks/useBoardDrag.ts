import {
  closestCenter,
  closestCorners,
  KeyboardCode,
  KeyboardSensor,
  MouseSensor,
  pointerWithin,
  TouchSensor,
  useSensor,
  useSensors,
  type CollisionDetection,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
  type Over,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { useState } from 'react';
import { findCard, getMoveChanges, moveCard, type Board } from '../lib/board';
import {
  APPLICATION_STATUSES,
  type Application,
  type ApplicationStatus,
} from '../types/application';
import { useMoveApplication } from './useApplications';

/** Finds the column under the pointer, then the nearest card inside it. */
const collisionDetection: CollisionDetection = (args) => {
  const column = pointerWithin(args).find(({ id }) =>
    APPLICATION_STATUSES.includes(id as ApplicationStatus),
  );
  // No pointer (keyboard), or it is outside every column.
  if (!column) return closestCorners(args);

  const cards = args.droppableContainers.filter(
    ({ id, data }) => id !== column.id && data.current?.status === column.id,
  );
  return cards.length
    ? closestCenter({ ...args, droppableContainers: cards })
    : [column];
};

/** Where the dragged card would land: on a card, or in an empty column. */
const getTarget = (board: Board, over: Over) => {
  const status = over.data.current?.status as ApplicationStatus;
  return (
    findCard(board, String(over.id)) ?? { status, index: board[status].length }
  );
};

/**
 * Drag and drop for the board. While dragging, a draft of the board follows the
 * card; dropping it saves the move and goes back to the real data.
 */
export const useBoardDrag = (savedBoard: Board) => {
  const [draft, setDraft] = useState<Board | null>(null);
  const [active, setActive] = useState<Application | null>(null);
  const moveApplication = useMoveApplication();
  const board = draft ?? savedBoard;

  const sensors = useSensors(
    // A small distance or delay tells a drag from a click or a scroll.
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 180, tolerance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
      // Enter is left out of `start` because it opens the card.
      keyboardCodes: {
        start: [KeyboardCode.Space],
        cancel: [KeyboardCode.Esc],
        end: [KeyboardCode.Space, KeyboardCode.Enter],
      },
    }),
  );

  const stop = () => {
    setActive(null);
    setDraft(null);
  };

  const onDragStart = ({ active }: DragStartEvent) => {
    const place = findCard(savedBoard, String(active.id));
    if (!place) return;
    setActive(savedBoard[place.status][place.index]);
    setDraft(savedBoard);
  };

  // Only changes of column: inside one, the sortable list makes room itself.
  const onDragOver = ({ active, over }: DragOverEvent) => {
    if (!over || !draft) return;
    const id = String(active.id);
    const target = getTarget(draft, over);
    if (findCard(draft, id)?.status === target.status) return;

    const activeTop = active.rect.current.translated?.top ?? 0;
    const isBelow = activeTop > over.rect.top + over.rect.height / 2;
    setDraft(
      moveCard(draft, id, target.status, target.index + (isBelow ? 1 : 0)),
    );
  };

  const onDragEnd = async ({ active: { id }, over }: DragEndEvent) => {
    if (!over || !draft || !active) return stop();

    const target = getTarget(draft, over);
    const next = moveCard(draft, String(id), target.status, target.index);
    const from = findCard(savedBoard, active.id);
    const to = findCard(next, active.id);
    const changes = getMoveChanges(next, active);
    const hasMoved = from?.status !== to?.status || from?.index !== to?.index;
    if (!hasMoved || !changes) return stop();

    // Keep the draft until the cache has the move, so the card never jumps.
    setActive(null);
    setDraft(next);
    await moveApplication(active, changes);
    setDraft(null);
  };

  return {
    board,
    active,
    dndProps: {
      sensors,
      collisionDetection,
      onDragStart,
      onDragOver,
      onDragEnd,
      onDragCancel: stop,
    },
  };
};
