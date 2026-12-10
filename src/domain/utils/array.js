/**
 * Returns up to `count` randomly selected elements from `items`
 * using an unbiased Fisher-Yates shuffle without mutating the source array.
 *
 * @template T
 * @param {T[]} items
 * @param {number} count
 * @returns {T[]}
 */
export const getRandomItems = (items, count) => {
  if (!Array.isArray(items) || count <= 0) return [];
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
};
