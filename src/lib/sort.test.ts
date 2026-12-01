import { describe, expect, it } from 'vitest';
import { sortByCreated } from './sort';

const items = [
  { name: 'Богдан', createdAt: 200 },
  { name: 'Андрій' },
  { name: 'Василь', createdAt: 100 },
  { name: 'Олег' },
];
const names = (order: 'name' | 'newest' | 'oldest') => sortByCreated(items, order, i => i.name).map(i => i.name);

describe('sortByCreated', () => {
  it('sorts by name', () => expect(names('name')).toEqual(['Андрій', 'Богдан', 'Василь', 'Олег']));
  it('newest first, undated last', () => expect(names('newest')).toEqual(['Богдан', 'Василь', 'Андрій', 'Олег']));
  it('oldest first, undated first', () => expect(names('oldest')).toEqual(['Андрій', 'Олег', 'Василь', 'Богдан']));
  it('does not mutate input', () => {
    sortByCreated(items, 'name', i => i.name);
    expect(items[0].name).toBe('Богдан');
  });
});
