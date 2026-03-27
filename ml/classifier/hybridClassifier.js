import { evaluateRules } from "./ruleEngine.js";
import { computeScores, getTopCondition } from "./scoring.js";

export const classify = ({
  keypoints,
  motionScore,
  breathing,
  fallDetected,
}) => {
  // 1. Extract rule signals
  const signals = evaluateRules({
    keypoints,
    motionScore,
    breathing,
    fallDetected,
  });

  // 2. Compute weighted scores
  const scores = computeScores(signals);

  // 3. Get best condition
  const condition = getTopCondition(scores);

  return {
    condition,
    scores,
    signals,
  };
};