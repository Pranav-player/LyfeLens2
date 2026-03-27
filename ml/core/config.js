export const CONFIG = {
  // Performance
  FPS_INTERVAL: 120, // ms between runs (~8 FPS)
  MAX_HISTORY: 15,

  // Pose filtering
  MIN_KEYPOINT_SCORE: 0.4,

  // Smoothing
  SMOOTHING_ALPHA: 0.7,

  // Motion detection
  STILLNESS_THRESHOLD: 0.01,
  HIGH_MOTION_THRESHOLD: 0.2,

  // Audio thresholds
  SILENCE_THRESHOLD: 0.02,
  PEAK_THRESHOLD: 0.6,

  // Confidence
  MIN_CONFIDENCE: 0.5,
};