import { processFrame } from "@lyfelens/ml";
import * as tf from "@tensorflow/tfjs";
import { decodeJpeg } from "@tensorflow/tfjs-react-native";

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

export const inferSceneTypeFromBase64Jpeg = async (imageBase64) => {
  if (!imageBase64) {
    return { mlResult: null, sceneType: null, confidence: 0 };
  }

  let imageTensor = null;

  try {
    const imageData = tf.util.encodeString(imageBase64, "base64");
    imageTensor = decodeJpeg(imageData);

    const mlResult = await processFrame(imageTensor, []);
    const confidence = mlResult?.confidence ?? 0;
    const predictedSceneType = mapConditionToSceneType(mlResult?.condition);

    const sceneType =
      predictedSceneType && confidence >= MIN_CONFIDENCE_FOR_SCENE
        ? predictedSceneType
        : null;

    return { mlResult, sceneType, confidence };
  } catch (error) {
    console.warn("ML inference failed (mobile):", error?.message || error);
    return { mlResult: null, sceneType: null, confidence: 0, error };
  } finally {
    if (imageTensor) {
      tf.dispose(imageTensor);
    }
  }
};
