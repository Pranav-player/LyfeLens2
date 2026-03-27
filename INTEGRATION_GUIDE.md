# LyeLens Frontend-Backend Integration Guide

## Overview

This document explains how the LyeLens frontend (mobile and web) is integrated with the backend API server.

## Architecture

### Backend
- **Server**: Express.js running on port 3000 (or Render.com deployment)
- **Location**: `/backend/lyfelens-mobile/lyfeLens-backend/`
- **Main Routes**:
  - `POST /session/start` - Creates a new session
  - `POST /session/end` - Ends a session
  - `POST /analyze` - Analyzes a scene/image with AI
  - `POST /alert` - Records an emergency alert

### Frontend

#### Web Application (`/frontend/`)
- **Framework**: React + Vite
- **API Service**: `/frontend/src/services/api.js`
- **Environment**: Uses `VITE_API_URL` environment variable

#### Mobile Application (`/frontend/mobile/`)
- **Framework**: React Native (Expo)
- **API Service**: `/frontend/mobile/services/api.js`
- **Environment**: Uses `REACT_APP_API_URL` environment variable

## API Integration Points

### 1. Session Management
Both mobile and web automatically start a session when the app loads:

**Mobile** (`HomeScreen.js`):
```javascript
const newSessionId = await apiService.startSession();
// Session ID passed to ARViewScreen via route params
```

**Web** (`HomeRefined.jsx`):
```javascript
const newSessionId = await apiService.startSession();
sessionStorage.setItem('lyfelens_sessionId', newSessionId);
```

### 2. Scene Analysis
When analyzing a scene/image:

**Mobile** (`ARViewScreen.js`):
```javascript
const result = await apiService.analyzeScene(
  sessionId,
  sceneType,
  imageBase64,
  audioContext,
  latitude,
  longitude
);
```

**Web** (Prepared for implementation):
- Can capture images from webcam
- Send to same endpoint as mobile

### 3. Emergency Alerts
When emergency is triggered:

**Mobile** (`ARViewScreen.js`):
```javascript
await apiService.triggerEmergencyAlert(
  sessionId,
  condition,
  latitude,
  longitude,
  message
);
```

**Web** (`EmergencyAlert.jsx`):
```javascript
await apiService.triggerEmergencyAlert(
  sessionId,
  condition,
  latitude,
  longitude,
  message
);
```

## Setup Instructions

### Prerequisites
- Node.js 16+ installed
- Backend running (see backend README)
- For mobile: Expo CLI installed (`npm install -g expo-cli`)

### Step 1: Configure Backend URL

Create `.env` files from the examples:

**For Web**:
```bash
cd /frontend
cp .env.example .env.local
```

Edit `/frontend/.env.local`:
```
VITE_API_URL=http://localhost:3000
```

**For Mobile**:
```bash
cd /frontend/mobile
cp .env.example .env
```

Edit `/frontend/mobile/.env`:
```
REACT_APP_API_URL=http://localhost:3000
# For physical device, use your machine's IP:
# REACT_APP_API_URL=http://192.168.1.100:3000
```

### Step 2: Install Dependencies

**Backend**:
```bash
cd backend/lyfelens-mobile/lyfeLens-backend
npm install
```

**Web**:
```bash
cd frontend
npm install
```

**Mobile**:
```bash
cd frontend/mobile
npm install
```

### Step 3: Start the Backend

```bash
cd backend/lyfelens-mobile/lyfeLens-backend
npm start
```

Backend will run on `http://localhost:3000`

### Step 4: Start the Frontend

**Web Development**:
```bash
cd frontend
npm run dev
# Opens at http://localhost:5173
```

**Mobile Development**:
```bash
cd frontend/mobile
npm start
# Then press 'i' for iOS or 'a' for Android simulator
# Or scan QR code with Expo Go app on physical device
```

## API Service Methods

### Available Methods in `apiService`

#### Session Management
```javascript
// Start a new session
const sessionId = await apiService.startSession();

// End a session
await apiService.endSession(sessionId);
```

#### Scene Analysis
```javascript
// Analyze a scene with optional image
const result = await apiService.analyzeScene(
  sessionId,        // Required: Session ID
  sceneType,        // Required: Type of scene (e.g., 'CARDIAC_ARREST')
  imageBase64,      // Optional: Base64 encoded image
  audioContext,     // Optional: Audio/text context
  latitude,         // Optional: GPS latitude
  longitude         // Optional: GPS longitude
);

// Returns:
// {
//   condition_code: 'CARDIAC_ARREST',
//   guidance_steps: [...],
//   confidence: 95,
//   source: 'cache|gemini|session'
// }
```

#### Emergency Alert
```javascript
// Trigger emergency alert
const result = await apiService.triggerEmergencyAlert(
  sessionId,        // Required: Session ID
  condition,        // Required: Condition code
  latitude,         // Optional: GPS latitude
  longitude,        // Optional: GPS longitude
  message           // Optional: Alert message
);

// Returns:
// {
//   success: true,
//   message: 'Emergency recorded. Call 112 immediately.',
//   coordinates: { lat, lng }
// }
```

#### Utility Methods
```javascript
// Convert image to base64
const base64 = await apiService.imageToBase64(imageFile);
```

## Error Handling

### Network Errors
- Both services include try-catch blocks
- Mobile shows `Alert` dialogs on error
- Web can display error banners
- Fallback session ID generated if backend unavailable

### Session Errors
- If session fails to create, fallback ID is used
- Session ID stored in `sessionStorage` (web) or passed via navigation (mobile)
- Always check for `sessionId` before API calls

## Debugging

### View Backend Logs
```bash
# Backend logs show:
# - Session start/end
# - Analysis requests
# - Emergency alerts
# - Cache hits
```

### View Frontend Logs
Open browser DevTools (web) or Expo console (mobile):
```javascript
console.log('Session started:', newSessionId);
console.log('Analysis result:', result);
console.log('Error analyzing scene:', error);
```

### Test API Manually
```bash
# Start a session
curl -X POST http://localhost:3000/session/start \
  -H "Content-Type: application/json"

# Analyze a scene
curl -X POST http://localhost:3000/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "sessionId": "session_xxx",
    "sceneType": "CARDIAC_ARREST",
    "lat": 0,
    "lng": 0
  }'

# Trigger emergency
curl -X POST http://localhost:3000/alert \
  -H "Content-Type: application/json" \
  -d '{
    "sessionId": "session_xxx",
    "condition": "CARDIAC_ARREST",
    "message": "Emergency triggered"
  }'
```

## Deployment

### Deploy Backend
Deployed on Render.com with free tier. See `backend/README.md` for details.

```bash
# Set environment variable in Render:
RENDER_URL=https://your-app.onrender.com
```

### Deploy Web Frontend
Can be deployed to Vercel, Netlify, or GitHub Pages:

```bash
# Vercel
npm install -g vercel
vercel --env VITE_API_URL=https://your-backend.onrender.com

# Or set in .env.production
```

### Deploy Mobile
Mobile app (Expo) can be:
- Published to Expo Store
- Built for iOS/Android with EAS Build
- Deployed as standalone app

## Troubleshooting

### "Connection refused" Error
- Ensure backend is running: `npm start` in backend directory
- Check backend URL in .env file
- For mobile on physical device, use machine IP instead of localhost
- Check firewall allows port 3000

### CORS Errors
- Backend should have CORS enabled (it does by default)
- If errors persist, check backend console for CORS configuration

### Blank/Loading Screen
- Check browser console (web) or Expo console (mobile)
- Verify backend is responding to health check: `curl http://localhost:3000/`
- Check sessionStorage (web) for session ID

### Images Not Analyzing
- Ensure image is properly converted to base64
- File size should be under 10MB (backend limit)
- Image format: JPG/PNG recommended
- Check Gemini API is configured in backend

## Next Steps

1. **Add image capture** to web ARCameraInterface
2. **Implement guidance steps** UI for StepGuidance page
3. **Add real-time video** analysis instead of stills
4. **Implement audio** guidance
5. **Add offline support** with local caching
6. **Enhance UI** with more detailed guidance

## Support

For issues or questions:
1. Check backend logs
2. Check frontend console logs  
3. Verify environment variables are set
4. Ensure backend is running on correct port
5. Test with manual curl commands
