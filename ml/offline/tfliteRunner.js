import { getModel } from "./modelLoader.js";

/**
 * Run offline inference
 */
export const runOfflineInference = async ({
  keypoints,
  motionScore,
}) => {
  const model = getModel();

  if (!model) {
    console.warn("Offline model not loaded");
    return fallbackResponse();
  }

  // 🔥 Simple rule-based fallback (fast + reliable)

  // Cardiac arrest detection
  if (motionScore < 0.01) {
    return {
      condition: "cardiac_arrest",
      confidence: 0.7,
      source: "offline",
    };
  }

  // High motion → seizure
  if (motionScore > 0.2) {
    return {
      condition: "seizure",
      confidence: 0.6,
      source: "offline",
    };
  }

  // Default
  return {
    condition: "unknown",
    confidence: 0.3,
    source: "offline",
  };
};

/**
 * Fallback response
 */
const fallbackResponse = () => ({
  condition: "unknown",
  confidence: 0,
  source: "offline",
});