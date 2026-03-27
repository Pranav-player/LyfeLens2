import { MOCK_KEYPOINTS } from "./mockKeypoints.js";
import { classify } from "../classifier/hybridClassifier.js";

/**
 * Run all test cases
 */
export const runTests = () => {
  const tests = [
    {
      name: "Cardiac Arrest (Still)",
      input: {
        keypoints: MOCK_KEYPOINTS.LYING_STILL,
        motionScore: 0.001,
        breathing: "no_breathing",
        fallDetected: true,
      },
      expected: "cardiac_arrest",
    },
    {
      name: "Choking",
      input: {
        keypoints: MOCK_KEYPOINTS.CHOKING,
        motionScore: 0.05,
        breathing: "irregular_breathing",
        fallDetected: false,
      },
      expected: "choking",
    },
    {
      name: "Seizure",
      input: {
        keypoints: MOCK_KEYPOINTS.SEIZURE,
        motionScore: 0.3,
        breathing: "normal",
        fallDetected: false,
      },
      expected: "seizure",
    },
  ];

  tests.forEach((test) => {
    const result = classify(test.input);

    const passed = result.condition === test.expected;

    console.log(
      `${passed ? "✅" : "❌"} ${test.name} → ${
        result.condition
      } (expected: ${test.expected})`
    );
  });
};