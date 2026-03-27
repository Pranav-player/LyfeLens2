import { CONFIG } from "../core/config.js";

let previousKeypoints = null;

/**
 * Smooth keypoints using EMA
 */
export const smoothKeypoints = (currentKeypoints) => {
  if (!currentKeypoints || currentKeypoints.length === 0) {
    return [];
  }

  // First frame → no smoothing
  if (!previousKeypoints) {
    previousKeypoints = currentKeypoints;
    return currentKeypoints;
  }

  const alpha = CONFIG.SMOOTHING_ALPHA;

  const smoothed = currentKeypoints.map((kp, i) => {
    const prev = previousKeypoints[i];

    // If previous missing, return current
    if (!prev) return kp;

    return {
      ...kp,
      x: alpha * prev.x + (1 - alpha) * kp.x,
      y: alpha * prev.y + (1 - alpha) * kp.y,
    };
  });

  previousKeypoints = smoothed;

  return smoothed;
};

/**
 * Reset smoothing (important when switching scenes)
 */
export const resetSmoothing = () => {
  previousKeypoints = null;
};