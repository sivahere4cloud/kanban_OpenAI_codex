import { describe, expect, it } from 'vitest';
import { addCard, deleteCard, initialColumns, moveCard, renameColumn } from '../lib/board';

describe('board operations', () => {
  it('starts with exactly five populated columns', () => {
    expect(initialColumns).toHaveLength(5);
    expect(initialColumns.flatMap((column) => column.cards)).not.toHaveLength(0);
  });
  it('renames a column and ignores a blank title', () => {
    expect(renameColumn(initialColumns, 'backlog', 'Ideas')[0].title).toBe('Ideas');
    expect(renameColumn(initialColumns, 'backlog', '  ')[0].title).toBe('Backlog');
  });
  it('adds and deletes a card', () => {
    const added = addCard(initialColumns, 'done', { id: 'new', title: 'Ship it', details: 'Celebrate the release.' });
    expect(added.find((column) => column.id === 'done')?.cards).toHaveLength(2);
    expect(deleteCard(added, 'new').find((column) => column.id === 'done')?.cards).toHaveLength(1);
  });
  it('moves a card to another column while preserving its content', () => {
    const card = initialColumns[0].cards[0];
    const moved = moveCard(initialColumns, card.id, 'done');
    expect(moved[0].cards).toHaveLength(1);
    expect(moved[4].cards.at(-1)).toEqual(card);
  });
});
