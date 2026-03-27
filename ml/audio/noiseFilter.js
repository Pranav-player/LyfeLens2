export const applyNoiseFilter = (audioBuffer) => {
  if (!audioBuffer || audioBuffer.length === 0) return [];

  const filtered = [];

  const NOISE_THRESHOLD = 0.01;

  for (let i = 0; i < audioBuffer.length; i++) {
    const val = audioBuffer[i];

    // Remove very low noise
    if (Math.abs(val) < NOISE_THRESHOLD) {
      filtered.push(0);
    } else {
      filtered.push(val);
    }
  }

  return filtered;
};
export default applyNoiseFilter;