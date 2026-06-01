export function wrap(min, max, v) {
  const range = max - min;
  if (range === 0) return min;
  // Proper modulo that works with negative ranges as well
  return ((v - min) % range + range) % range + min;
}

export default { wrap };
