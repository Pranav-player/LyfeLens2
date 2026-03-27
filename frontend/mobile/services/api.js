// Mobile API Service
// Connects to backend at http://localhost:3000 (or deployed Render URL)

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

export const apiService = {
  // Session Management
  async startSession() {
    try {
      const response = await fetch(`${API_BASE_URL}/session/start`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      if (!response.ok) throw new Error('Failed to start session');
      const data = await response.json();
      return data.sessionId;
    } catch (error) {
      console.error('Error starting session:', error);
      throw error;
    }
  },

  async endSession(sessionId) {
    try {
      const response = await fetch(`${API_BASE_URL}/session/end`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
      });
      if (!response.ok) throw new Error('Failed to end session');
      return await response.json();
    } catch (error) {
      console.error('Error ending session:', error);
      throw error;
    }
  },

  // Scene Analysis
  async analyzeScene(sessionId, sceneType, imageBase64 = null, audioContext = '', lat = 0, lng = 0) {
    try {
      const payload = {
        sessionId,
        sceneType,
        imageBase64,
        audioContext,
        lat,
        lng,
      };

      const response = await fetch(`${API_BASE_URL}/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error('Failed to analyze scene');
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error analyzing scene:', error);
      throw error;
    }
  },

  // Emergency Alert
  async triggerEmergencyAlert(sessionId, condition, lat = 0, lng = 0, message = '') {
    try {
      const payload = {
        sessionId,
        condition,
        lat,
        lng,
        message,
      };

      const response = await fetch(`${API_BASE_URL}/alert`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error('Failed to trigger emergency alert');
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error triggering emergency alert:', error);
      throw error;
    }
  },

  // Helper to convert image to base64
  async imageToBase64(imagePath) {
    try {
      const response = await fetch(imagePath);
      const blob = await response.blob();
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result.split(',')[1]);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    } catch (error) {
      console.error('Error converting image to base64:', error);
      throw error;
    }
  },
};

export default apiService;
