/**
 * Check if keypoints array is valid
 */
export const isValidKeypoints = (kps) => {
  return Array.isArray(kps) && kps.length > 0;
};

/**
 * Check if keypoint exists
 */
export const hasKeypoint = (kps, name) => {
  return kps.some((kp) => kp.name === name);
};

/**
 * Safe getter
 */
export const getKeypoint = (kps, name) => {
  return kps.find((kp) => kp.name === name) || null;
};

/**
 * Validate numeric value
 */
export const isValidNumber = (val) => {
  return typeof val === "number" && !isNaN(val);
};