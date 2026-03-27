import { CONFIG } from "../core/config.js";
import { BREATHING_STATES } from "../core/constants.js";

export const detectBreathing = (features) => {
  const { avgAmplitude, peakCount, zeroCrossings } = features;

  // 🔴 No breathing (silence)
  if (avgAmplitude < CONFIG.SILENCE_THRESHOLD) {
    return BREATHING_STATES.NONE;
  }

  // 🟠 Irregular breathing (gasping / choking)
  if (
    peakCount > 20 &&
    zeroCrossings > 30
  ) {
    return BREATHING_STATES.IRREGULAR;
  }

  // 🟢 Normal breathing
  return BREATHING_STATES.NORMAL;
};