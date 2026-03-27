// 🔹 Helper function (PRIVATE)
const get = (kps, name) =>
  kps.find((kp) => kp.name === name);

// 🔹 Detect choking posture (hands near throat)
const isHandsOnThroat = (kps) => {
  const left = get(kps, "left_wrist");
  const right = get(kps, "right_wrist");
  const head = get(kps, "head");

  if (!left || !right || !head) return false;

  return (
    Math.abs(left.y - head.y) < 0.1 &&
    Math.abs(right.y - head.y) < 0.1
  );
};

// 🔹 Detect lying position (horizontal body)
const isLying = (kps) => {
  const head = get(kps, "head");
  const hip = get(kps, "left_hip");

  if (!head || !hip) return false;

  return Math.abs(head.y - hip.y) < 0.15;
};

// 🔹 Detect unconscious but breathing
const isUnconsciousBreathing = (motionScore, breathing) => {
  return motionScore < 0.02 && breathing === "normal";
};

// 🔹 Detect fracture (abnormal limb spread / angle)
const isFracture = (kps) => {
  const leftWrist = get(kps, "left_wrist");
  const rightWrist = get(kps, "right_wrist");

  if (!leftWrist || !rightWrist) return false;

  return Math.abs(leftWrist.x - rightWrist.x) > 0.5;
};

// 🔹 Detect stroke (body asymmetry)
const isStroke = (kps) => {
  const left = get(kps, "left_wrist");
  const right = get(kps, "right_wrist");

  if (!left || !right) return false;

  return Math.abs(left.y - right.y) > 0.2;
};

// 🔹 Placeholder (requires image backend)
const isBleeding = () => false;

// 🔹 Placeholder (requires image backend)
const isBurns = () => false;

// 🔥 MAIN FUNCTION (exported)
export const evaluateRules = ({
  keypoints,
  motionScore,
  breathing,
  fallDetected,
}) => {
  return {
    // Motion-based
    isStill: motionScore < 0.01,
    highMotion: motionScore > 0.2,

    // Audio-based
    noBreathing: breathing === "no_breathing",
    irregularBreathing: breathing === "irregular_breathing",

    // Pose-based
    handsOnThroat: isHandsOnThroat(keypoints),
    lyingDown: isLying(keypoints),

    // Combined logic
    unconsciousBreathing: isUnconsciousBreathing(
      motionScore,
      breathing
    ),

    fracture: isFracture(keypoints),
    stroke: isStroke(keypoints),

    // Backend-dependent
    bleeding: isBleeding(),
    burns: isBurns(),

    // Event-based
    fallDetected,
  };
};