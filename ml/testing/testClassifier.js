import { classify } from "../classifier/hybridClassifier.js";

const mockKeypoints = [
  { name: "head", x: 0.5, y: 0.3 },
  { name: "left_hip", x: 0.5, y: 0.31 },
];

const test = () => {
  const result = classify({
    keypoints: mockKeypoints,
    motionScore: 0.001,
    breathing: "no_breathing",
    fallDetected: true,
  });

  console.log("Condition:", result.condition);
  console.log("Scores:", result.scores);
};

test();