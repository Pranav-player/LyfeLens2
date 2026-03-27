// Simulated keypoints for different scenarios

export const MOCK_KEYPOINTS = {
  LYING_STILL: [
    { name: "head", x: 0.5, y: 0.4, score: 0.95 },
    { name: "left_hip", x: 0.5, y: 0.45, score: 0.95 },
    { name: "right_hip", x: 0.52, y: 0.45, score: 0.95 },
    { name: "left_wrist", x: 0.45, y: 0.42, score: 0.9 },
    { name: "right_wrist", x: 0.55, y: 0.42, score: 0.9 },
  ],

  CHOKING: [
    { name: "head", x: 0.5, y: 0.3, score: 0.95 },
    { name: "left_wrist", x: 0.48, y: 0.31, score: 0.95 },
    { name: "right_wrist", x: 0.52, y: 0.31, score: 0.95 },
    { name: "left_hip", x: 0.5, y: 0.6, score: 0.9 },
  ],

  SEIZURE: [
    { name: "head", x: 0.5, y: 0.3, score: 0.95 },
    { name: "left_wrist", x: 0.3, y: 0.5, score: 0.9 },
    { name: "right_wrist", x: 0.7, y: 0.6, score: 0.9 },
    { name: "left_hip", x: 0.5, y: 0.7, score: 0.9 },
  ],
};