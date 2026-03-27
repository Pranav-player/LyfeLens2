import { CONFIG } from "../core/config.js";

export const extractAudioFeatures = (audioBuffer) => {
  if (!audioBuffer || audioBuffer.length === 0) {
    return {
      avgAmplitude: 0,
      peakCount: 0,
      zeroCrossings: 0,
    };
  }

  let sum = 0;
  let peaks = 0;
  let zeroCrossings = 0;

  for (let i = 0; i < audioBuffer.length; i++) {
    const val = Math.abs(audioBuffer[i]);

    sum += val;

    // Peak detection
    if (val > CONFIG.PEAK_THRESHOLD) peaks++;

    // Zero crossing (signal change detection)
    if (i > 0 && audioBuffer[i - 1] * audioBuffer[i] < 0) {
      zeroCrossings++;
    }
  }

  const avgAmplitude = sum / audioBuffer.length;

  return {
    avgAmplitude,
    peakCount: peaks,
    zeroCrossings,
  };
};