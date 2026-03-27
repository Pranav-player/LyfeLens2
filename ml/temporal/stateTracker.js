import { CONFIG } from "../core/config.js";

let history = [];

/**
 * Store keypoints history
 */
export const updateHistory = (keypoints) => {
  if (!keypoints || keypoints.length === 0) return;

  history.push(keypoints);

  // Keep only last N frames
  if (history.length > CONFIG.MAX_HISTORY) {
    history.shift();
  }
};

/**
 * Get movement score (how much body moved)
 */
export const getMovementScore = () => {
  if (history.length < 2) return 0;

  let totalMovement = 0;

  for (let i = 1; i < history.length; i++) {
    const prev = history[i - 1];
    const curr = history[i];

    totalMovement += computeFrameMovement(prev, curr);
  }

  return totalMovement / history.length;
};

/**
 * Reset history (important for new sessions)
 */
export const resetHistory = () => {
  history = [];
};

/**
 * Internal helper
 */
const computeFrameMovement = (prev, curr) => {
  let movement = 0;

  for (let i = 0; i < prev.length; i++) {
    const p1 = prev[i];
    const p2 = curr[i];

    if (!p1 || !p2) continue;

    movement += Math.abs(p1.x - p2.x) + Math.abs(p1.y - p2.y);
  }

  return movement;
};