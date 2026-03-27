/**
 * Convert ML output → backend request format
 */
export const formatForBackend = (data) => {
  if (!data) return null;

  return {
    session_id: generateSessionId(),
    scene: data.condition,
    keypoints: data.keypoints.map((kp) => ({
      name: kp.name,
      x: kp.x,
      y: kp.y,
    })),
  };
};

/**
 * Send data to backend API
 */
export const sendToBackend = async (formattedData, endpoint) => {
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formattedData),
    });

    const result = await response.json();

    return result;
  } catch (err) {
    console.error("API error:", err);
    return null;
  }
};