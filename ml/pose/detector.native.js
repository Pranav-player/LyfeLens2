import * as poseDetection from "@tensorflow-models/pose-detection/dist/index.js";
import * as tf from "@tensorflow/tfjs";
import "@tensorflow/tfjs-react-native";

let detector = null;

/**
 * Initialize MoveNet model (React Native)
 */
export const initDetector = async () => {
  if (detector) return detector;

  await tf.ready();

  // Best-effort backend selection for RN
  try {
    if (tf.getBackend() !== "rn-webgl") {
      await tf.setBackend("rn-webgl");
    }
  } catch {
    // If rn-webgl isn't available, fall back to whatever backend TFJS picked.
  }

  const modelType =
    poseDetection?.movenet?.modelType?.SINGLEPOSE_LIGHTNING ?? "lightning";

  detector = await poseDetection.createDetector(
    poseDetection.SupportedModels.MoveNet,
    {
      modelType,
    }
  );

  console.log("MoveNet initialized (native)");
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
