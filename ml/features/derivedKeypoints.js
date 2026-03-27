export const addDerivedKeypoints = (kps) => {
  if (!kps || kps.length === 0) return [];

  const leftShoulder = get(kps, "left_shoulder");
  const rightShoulder = get(kps, "right_shoulder");

  // Add chest midpoint
  if (leftShoulder && rightShoulder) {
    kps.push({
      name: "chest",
      x: (leftShoulder.x + rightShoulder.x) / 2,
      y: (leftShoulder.y + rightShoulder.y) / 2,
      score: 1,
    });
  }

  return kps;
};

// helper (private)
const get = (kps, name) =>
  kps.find((kp) => kp.name === name);