/**
 * Detect fall using head vs hip position
 */
export const detectFall = (keypoints) => {
  if (!keypoints || keypoints.length === 0) return false;

  const head = get(keypoints, "head");
  const hip = get(keypoints, "left_hip");

  if (!head || !hip) return false;

  // If head suddenly below hip → fall
  return head.y > hip.y;
};

/**
 * Helper
 */
const get = (kps, name) =>
  kps.find((kp) => kp.name === name);