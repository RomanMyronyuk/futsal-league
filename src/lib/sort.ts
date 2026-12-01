export type SortOrder = 'name' | 'newest' | 'oldest';

export const SORT_LABELS: Record<SortOrder, string> = {
  name: 'За імʼям',
  newest: 'Спершу нові',
  oldest: 'Спершу старі',
};

/**
 * Sorts by name or creation time. Items without `createdAt` (created before the
 * field existed) count as the oldest; ties fall back to name.
 */
export const sortByCreated = <T extends { createdAt?: number }>(
  items: T[],
  order: SortOrder,
  nameOf: (item: T) => string
): T[] => {
  const byName = (a: T, b: T) => nameOf(a).localeCompare(nameOf(b), 'uk');
  return items.slice().sort((a, b) => {
    if (order === 'name') return byName(a, b);
    const diff = (a.createdAt ?? 0) - (b.createdAt ?? 0);
    return (order === 'newest' ? -diff : diff) || byName(a, b);
  });
};
