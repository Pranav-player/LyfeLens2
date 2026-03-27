export const normalizeKeypoints = (keypoints, width, height) => {
  if (!keypoints) return [];

  return keypoints.map((kp) => ({
    name: kp.name,
    x: kp.x / width,
    y: kp.y / height,
    score: kp.score,
  }));
};