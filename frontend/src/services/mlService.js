import { processFrame } from "@lyfelens/ml";

const MIN_CONFIDENCE_FOR_SCENE = 0.6;

const mapConditionToSceneType = (condition) => {
  switch (condition) {
    case "cardiac_arrest":
      return "CARDIAC_ARREST";
    case "bleeding":
      return "BLEEDING";
    case "fracture":
      return "FRACTURE";
    case "burns":
      return "BURNS";
    case "unconscious_breathing":
      return "UNCONSCIOUS_BREATHING";
    case "choking":
      return "CHOKING";
    case "seizure":
      return "SEIZURE";
    case "stroke":
      return "STROKE";
    default:
      return null;
  }
};

export const inferSceneTypeFromCanvas = async (canvasEl) => {
  if (!canvasEl) {
    return { mlResult: null, sceneType: null, confidence: 0 };
  }

  try {
    const mlResult = await processFrame(canvasEl, []);
    const confidence = mlResult?.confidence ?? 0;
    const predictedSceneType = mapConditionToSceneType(mlResult?.condition);

    const sceneType =
      predictedSceneType && confidence >= MIN_CONFIDENCE_FOR_SCENE
        ? predictedSceneType
        : null;

    return { mlResult, sceneType, confidence };
  } catch (error) {
    console.warn("ML inference failed (web):", error);
    return { mlResult: null, sceneType: null, confidence: 0, error };
  }
};
