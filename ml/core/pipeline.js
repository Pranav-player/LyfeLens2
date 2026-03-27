import { CONFIG } from "./config.js";
import { CONDITIONS, WARNINGS } from "./constants.js";

import { applyNoiseFilter } from "../audio/noiseFilter.js";

import { detectPose } from "../pose/movenet.js";
import { smoothKeypoints } from "../smoothing/emaFilter.js";
import { addDerivedKeypoints } from "../features/derivedKeypoints.js";

import {
  updateHistory,
  getMovementScore,
} from "../temporal/stateTracker.js";

import { detectFall } from "../temporal/fallDetection.js";

import { extractAudioFeatures } from "../audio/audioFeatures.js";
import { detectBreathing } from "../audio/breathing.js";

import { classify } from "../classifier/hybridClassifier.js";

import { getAction } from "./actionMapper.js";

/**
 * Main ML pipeline
 */
export const runPipeline = async (frame, audioBuffer) => {
  try {
    // 1. Pose detection
    let keypoints = await detectPose(frame);

    if (!keypoints || keypoints.length === 0) {
      throw new Error("No body detected");
    }

    // 2. Filter low-confidence keypoints
    keypoints = keypoints.filter(
      (kp) => kp.score >= CONFIG.MIN_KEYPOINT_SCORE
    );

    // 3. Smooth keypoints (reduce jitter)
    keypoints = smoothKeypoints(keypoints);

    // 4. Add derived keypoints (chest, etc.)
    keypoints = addDerivedKeypoints(keypoints);

    // 5. Temporal tracking
    updateHistory(keypoints);
    const motionScore = getMovementScore();

    // 6. Detect fall
    const fallDetected = detectFall(keypoints);

    // 7. Audio analysis (CLEAN + FEATURES + BREATHING)
    const audioInput = Array.isArray(audioBuffer) ? audioBuffer : [];
    // Removed noise filter; directly use audio input
    const cleanAudio = audioInput;
    const audioFeatures = extractAudioFeatures(cleanAudio);
    const breathingState = detectBreathing(audioFeatures);

    // 8. Classification (hybrid AI)
    const { condition, scores } = classify({
      keypoints,
      motionScore,
      breathing: breathingState,
      fallDetected,
    });

    // 9. Confidence calculation
    const confidence = computeConfidence(scores);

    // 10. Safety layer
    if (confidence < CONFIG.MIN_CONFIDENCE) {
      return {
        condition: CONDITIONS.UNKNOWN,
        confidence,
        warning: WARNINGS.LOW_CONFIDENCE,
        keypoints,
      };
    }

    const action = getAction(condition);
    // 11. Final output
    return {
      condition,
      confidence,
      motionScore,
      breathing: breathingState,
      fallDetected,
      keypoints,
      action,
    };
  } catch (err) {
    console.error("ML Pipeline Error:", err);
    return buildFailure("Pipeline crash");
  }
};

/**
 * Compute confidence score
 */
const computeConfidence = (scores) => {
  const values = Object.values(scores || {});

  if (values.length === 0) return 0;

  const total = values.reduce((a, b) => a + b, 0);
  const max = Math.max(...values);

  if (total === 0 || max === 0) return 0;
  
  // Normalize: average score relative to max possible
  return Math.min(1, (total / values.length) / max);
};

/**
 * Failure response
 */
const buildFailure = (reason) => {
  return {
    condition: CONDITIONS.UNKNOWN,
    confidence: 0,
    warning: reason,
    keypoints: [],
  };
};
