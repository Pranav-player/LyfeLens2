import * as poseDetection from "@tensorflow-models/pose-detection/dist/index.js";
import * as tf from "@tensorflow/tfjs";
import "@tensorflow/tfjs-backend-webgl";

let detector = null;

/**
 * Initialize MoveNet model
 */
export const initDetector = async () => {
  if (detector) return detector;

  await tf.ready();
  // Best-effort backend selection for browsers
  try {
    if (tf.getBackend() !== "webgl") {
      await tf.setBackend("webgl");
    }
  } catch {
    // ignore; TFJS will fall back to an available backend
  }

  const modelType =
    poseDetection?.movenet?.modelType?.SINGLEPOSE_LIGHTNING ?? "lightning";

  detector = await poseDetection.createDetector(
    poseDetection.SupportedModels.MoveNet,
    {
      modelType, // fast for realtime
    }
  );

  console.log("MoveNet initialized");

  return detector;
};

/**
 * Get detector instance
 */
export const getDetector = () => {
  if (!detector) {
    throw new Error("Detector not initialized");
  }
  return detector;
};