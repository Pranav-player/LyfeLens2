import { distance, angle, getBodyOrientation } from "./bodyMetrics.js";

export const buildFeatureVector = (kps) => {
  if (!kps || kps.length === 0) return null;

  const leftHand = get(kps, "left_wrist");
  const rightHand = get(kps, "right_wrist");
  const head = get(kps, "head");
  const chest = get(kps, "chest");
  const hip = get(kps, "left_hip");

  return {
    // distances
    handToHeadLeft: distance(leftHand, head),
    handToHeadRight: distance(rightHand, head),

    handToChestLeft: distance(leftHand, chest),
    handToChestRight: distance(rightHand, chest),

    // angles
    armAngleLeft: angle(leftHand, get(kps, "left_elbow"), get(kps, "left_shoulder")),
    armAngleRight: angle(rightHand, get(kps, "right_elbow"), get(kps, "right_shoulder")),

    // posture
    bodyOrientation: getBodyOrientation(kps),

    // symmetry
    handSymmetry: Math.abs(
      (leftHand?.x || 0) - (rightHand?.x || 0)
    ),
  };
};

// helper
const get = (kps, name) =>
  kps.find((kp) => kp.name === name);