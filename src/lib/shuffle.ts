// Seeded shuffle: the same seed always gives the same order,
// so picks don't jump around when a component re-renders.
export function shuffle<T>(items: readonly T[], seed: number): T[] {
  const result = [...items];
  let state = seed;

  for (let i = result.length - 1; i > 0; i--) {
    state = (state * 48271) % 2147483647;
    const j = state % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}
