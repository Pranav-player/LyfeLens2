let model = null;

/**
 * Load offline model (mock or real)
 */
export const loadOfflineModel = async () => {
  try {
    // 🔹 For now: mock model (fast + reliable)
    model = {
      name: "offline-basic-model",
      version: "1.0",
    };

    console.log("Offline model loaded");

    return model;
  } catch (err) {
    console.error("Model loading failed:", err);
    return null;
  }
};

/**
 * Get loaded model
 */
export const getModel = () => model;