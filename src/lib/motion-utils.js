export function wrap(min, max, v) {
  const range = max - min;
  if (range === 0) return min;
  return ((v - min) % range + range) % range + min;
}

