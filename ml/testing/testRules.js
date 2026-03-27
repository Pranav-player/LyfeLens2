import { evaluateRules } from "../classifier/ruleEngine.js";

const mockKeypoints = [
  { name: "head", x: 0.5, y: 0.3 },
  { name: "left_hip", x: 0.5, y: 0.32 },
  { name: "left_wrist", x: 0.5, y: 0.31 },
  { name: "right_wrist", x: 0.5, y: 0.31 },
];

const test = () => {
  const signals = evaluateRules({
    keypoints: mockKeypoints,
    motionScore: 0.001,
    breathing: "no_breathing",
    fallDetected: true,
  });

  console.log("Signals:", signals);
};

test();