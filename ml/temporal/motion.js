import { CONFIG } from "../core/config.js";

/**
 * Detect if person is still (important for cardiac arrest)
 */
export const isStill = (motionScore) => {
  return motionScore < CONFIG.STILLNESS_THRESHOLD;
};

/**
 * Detect high motion (seizure)
 */
export const isHighMotion = (motionScore) => {
  return motionScore > CONFIG.HIGH_MOTION_THRESHOLD;
};