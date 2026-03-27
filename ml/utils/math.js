/**
 * Clamp value between min and max
 */
export const clamp = (value, min = 0, max = 1) => {
  return Math.max(min, Math.min(max, value));
};

/**
 * Distance between two points
 */
export const distance = (a, b) => {
  if (!a || !b) return 0;

  return Math.sqrt(
    Math.pow(a.x - b.x, 2) +
    Math.pow(a.y - b.y, 2)
  );
};

/**
 * Normalize value (0–1 range)
 */
export const normalize = (value, min, max) => {
  if (max - min === 0) return 0;
  return (value - min) / (max - min);
};

/**
 * Average of numbers
 */
export const average = (arr) => {
  if (!arr || arr.length === 0) return 0;

  const sum = arr.reduce((a, b) => a + b, 0);
  return sum / arr.length;
};