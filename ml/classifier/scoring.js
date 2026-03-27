import { CONDITIONS } from "../core/constants.js";

export const computeScores = (signals) => {
  const scores = {
    [CONDITIONS.CARDIAC_ARREST]: 0,
    [CONDITIONS.BLEEDING]: 0,
    [CONDITIONS.UNCONSCIOUS_BREATHING]: 0,
    [CONDITIONS.FRACTURE]: 0,
    [CONDITIONS.BURNS]: 0,
    [CONDITIONS.CHOKING]: 0,
    [CONDITIONS.SEIZURE]: 0,
    [CONDITIONS.STROKE]: 0,
    [CONDITIONS.NORMAL]: 0,
  };

  // 🔴 CARDIAC ARREST
  if (signals.isStill) scores[CONDITIONS.CARDIAC_ARREST] += 2;
  if (signals.noBreathing) scores[CONDITIONS.CARDIAC_ARREST] += 3;
  if (signals.lyingDown) scores[CONDITIONS.CARDIAC_ARREST] += 1;
  if (signals.fallDetected) scores[CONDITIONS.CARDIAC_ARREST] += 1;

  // 🟠 CHOKING
  if (signals.handsOnThroat) scores[CONDITIONS.CHOKING] += 3;
  if (signals.irregularBreathing) scores[CONDITIONS.CHOKING] += 2;

  // 🔵 SEIZURE
  if (signals.highMotion) scores[CONDITIONS.SEIZURE] += 3;
  if (!signals.isStill && signals.highMotion)
    scores[CONDITIONS.SEIZURE] += 1;

  // 🟢 NORMAL
  if (!signals.noBreathing && !signals.highMotion)
    scores[CONDITIONS.NORMAL] += 2;

  return scores;
};

export const getTopCondition = (scores) => {
  const entries = Object.entries(scores || {});
  if (entries.length === 0) return CONDITIONS.UNKNOWN;

  let bestCondition = CONDITIONS.UNKNOWN;
  let bestScore = 0;

  for (const [condition, score] of entries) {
    const numericScore = typeof score === "number" ? score : 0;
    if (numericScore > bestScore) {
      bestScore = numericScore;
      bestCondition = condition;
    }
  }

  return bestScore > 0 ? bestCondition : CONDITIONS.UNKNOWN;
};