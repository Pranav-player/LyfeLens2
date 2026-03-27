import { CONFIG } from "../core/config.js";

/**
 * Remove low-confidence keypoints
 */
export const filterKeypoints = (keypoints) => {
  if (!keypoints || keypoints.length === 0) return [];

  return keypoints.filter(
    (kp) => kp.score >= CONFIG.MIN_KEYPOINT_SCORE
  );
};

/**
 * Compute average confidence
 */
export const getAverageConfidence = (keypoints) => {
  if (!keypoints || keypoints.length === 0) return 0;

  const total = keypoints.reduce((sum, kp) => sum + kp.score, 0);

  return total / keypoints.length;
};