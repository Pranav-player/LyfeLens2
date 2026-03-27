import { runPipeline } from "../core/pipeline.js";

let isProcessing = false;

/**
 * Process a single frame + audio
 */
export const processFrame = async (frame, audioBuffer) => {
  // Prevent overlapping calls (important for performance)
  if (isProcessing) return null;

  isProcessing = true;

  try {
    const result = await runPipeline(frame, audioBuffer);

    return result;
  } catch (err) {
    console.error("Frame processing error:", err);
    return null;
  } finally {
    isProcessing = false;
  }
};