import { initDetector, getDetector } from "./detector.js";
import { normalizeKeypoints } from "./normalize.js";

/**
 * Detect pose from frame
 */
export const detectPose = async (frame) => {
  try {
    // Ensure detector is ready
    await initDetector();
    const detector = getDetector();

    // Run pose estimation
    const poses = await detector.estimatePoses(frame);

    if (!poses || poses.length === 0) {
      return [];
    }

    const keypoints = poses[0].keypoints;

    // Get frame size
    const width = frame.width || 1;
    const height = frame.height || 1;

    // Normalize coordinates
    return normalizeKeypoints(keypoints, width, height);
  } catch (err) {
    console.error("Pose detection error:", err);
    return [];
  }
};