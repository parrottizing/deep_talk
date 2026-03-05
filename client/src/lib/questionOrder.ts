export function createShuffledIndices(length: number): number[] {
  const indices = Array.from({ length }, (_, index) => index);

  for (let i = indices.length - 1; i > 0; i -= 1) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[randomIndex]] = [indices[randomIndex], indices[i]];
  }

  return indices;
}
