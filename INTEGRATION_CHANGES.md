# Frontend-Backend Integration Summary

## Changes Made

### 1. API Service Layer

#### Created: `/frontend/mobile/services/api.js`
- Mobile API client for React Native
- Methods:
  - `startSession()` - Initiates a new session
  - `endSession(sessionId)` - Closes a session
  - `analyzeScene()` - Sends scene data to backend for analysis
  - `triggerEmergencyAlert()` - Records emergency alerts
  - `imageToBase64()` - Converts images to base64

#### Created: `/frontend/src/services/api.js`
- Web API client for React/Vite
- Same interface as mobile for consistency
- Uses `VITE_API_URL` environment variable

### 2. Mobile App Integration

#### Updated: `/frontend/mobile/screens/HomeScreen.js`
- Added `useEffect` to start session on app load
- Displays loading and connection status
- Passes sessionId to ARViewScreen
- Shows error alerts if session fails

#### Updated: `/frontend/mobile/screens/ARViewScreen.js`
- Receives sessionId from navigation params
- Added camera reference for capturing images
- Added `captureAndAnalyze()` function to:
  - Capture photo from camera
  - Send to backend analyze endpoint
  - Receive analysis results
- Added `handleEmergency()` to trigger emergency alerts
- Passes analysis results to GuidancePanel

#### Updated: `/frontend/mobile/components/GuidancePanel.js`
- Displays analysis results (condition, confidence)
- Shows guidance steps with ability to navigate
- "Analyze" button triggers scene analysis
- "Emergency" button triggers emergency alert
- Navigation between steps

#### Updated: `/frontend/mobile/components/EmergencyButton.js`
- Added loading state
- Disabled when loading
- Added sessionId prop for context

### 3. Web App Integration

#### Updated: `/frontend/src/pages/HomeRefined.jsx`
- Added session initialization on page load
- Displays session status and connection state
- Error banner for connection failures
- Emergency button disabled until session ready
- Session ID stored in sessionStorage

#### Updated: `/frontend/src/pages/EmergencyAlert.jsx`
- Gets current GPS location (with fallback)
- 5-second countdown timer with progress
- Receives sessionId from navigation state
- Auto-triggers emergency alert on countdown
- Displays real coordinates
- Session cleanup on cancel

### 4. Configuration Files

#### Created: `/frontend/.env.example`
- Vite environment variable: `VITE_API_URL`
- Example: `http://localhost:3000`

#### Created: `/frontend/mobile/.env.example`
- React Native environment variable: `REACT_APP_API_URL`
- Supports localhost and IP address

### 5. Documentation

#### Created: `/INTEGRATION_GUIDE.md`
- Complete integration setup guide
- API endpoint documentation
- Environment configuration steps
- Debugging tips
- Deployment instructions
- Troubleshooting guide

## Integration Flow

### Mobile Flow

```
HomeScreen
  ↓
  startSession() → creates sessionId
  ↓
Navigation to ARViewScreen (with sessionId)
  ↓
ARViewScreen
  ↓
  requestLocationPermission()
  ↓
GuidancePanel (receives sessionId)
  ↓
  User taps "Analyze"
  ↓
  captureAndAnalyze()
    ├─ Take photo
    ├─ Convert to base64
    ├─ Send to /analyze endpoint
    └─ Display results
  ↓
  User taps "Emergency"
  ↓
  triggerEmergencyAlert()
    ├─ Send to /alert endpoint
    └─ Record emergency
```

### Web Flow

```
HomeRefined
  ↓
  startSession() → creates sessionId
  ↓
  sessionStorage.setItem('lyfelens_sessionId', sessionId)
  ↓
Navigation to EmergencyAlert (with sessionId)
  ↓
EmergencyAlert
  ↓
  requestLocationPermission()
  ↓
  5-second countdown starts
  ↓
  Countdown completes or user triggers
  ↓
  triggerEmergencyAlert()
    ├─ Send to /alert endpoint
    └─ Record emergency with location
```

## Backend Endpoints Used

### POST /session/start
**Request**: None
**Response**: `{ sessionId: "session_xxx" }`
**Used by**: HomeScreen (mobile), HomeRefined (web)

### POST /session/end
**Request**: `{ sessionId: "session_xxx" }`
**Response**: `{ success: true }`
**Used by**: EmergencyAlert cancel (web)

### POST /analyze
**Request**:
```json
{
  "sessionId": "session_xxx",
  "sceneType": "CARDIAC_ARREST",
  "imageBase64": "...",
  "audioContext": "",
  "lat": 0,
  "lng": 0
}
```

**Response**:
```json
{
  "condition_code": "CARDIAC_ARREST",
  "guidance_steps": [...],
  "confidence": 95,
  "source": "cache|gemini|session"
}
```

**Used by**: ARViewScreen (mobile)

### POST /alert
**Request**:
```json
{
  "sessionId": "session_xxx",
  "lat": 40.7128,
  "lng": -74.0060,
  "condition": "CARDIAC_ARREST",
  "message": "Emergency triggered"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Emergency recorded. Call 112 immediately.",
  "coordinates": { "lat": 40.7128, "lng": -74.0060 }
}
```

**Used by**: ARViewScreen (mobile), EmergencyAlert (web)

## Environment Variables

### Web (`/frontend/.env.local`)
```
VITE_API_URL=http://localhost:3000
```

### Mobile (`/frontend/mobile/.env`)
```
REACT_APP_API_URL=http://localhost:3000
```

## Testing

### Quick Test Steps

1. **Start Backend**
   ```bash
   cd backend/lyfelens-mobile/lyfeLens-backend
   npm start
   ```

2. **Start Web App**
   ```bash
   cd frontend
   npm run dev
   # Visit http://localhost:5173
   ```

3. **Test Session Creation**
   - Open web app
   - Should see "Session initializing..." briefly
   - Should show "Session Active" status

4. **Test Emergency Flow**
   - Click "Start Emergency"
   - Should navigate to emergency alert page
   - 5-second countdown should start
   - Emergency should be recorded

5. **Test Mobile**
   ```bash
   cd frontend/mobile
   npm start
   # Follow Expo instructions
   ```
   - App should show session initializing
   - Can tap "Start Emergency" to go to AR view

## Known Limitations

1. **Image Analysis**: Currently only supports scene type selection, no actual image capture in web yet
2. **Real-time Video**: Uses still images, not continuous video stream
3. **Offline Mode**: Falls back to stub responses, no local caching
4. **Audio**: Audio context is prepared but not implemented
5. **Location**: Requires browser/device location permission

## Future Improvements

1. Implement video stream analysis for mobile
2. Add webcam support to web app
3. Real-time guidance with voice
4. Offline scenario caching
5. Multi-language support
6. Advanced analytics dashboard
7. Integration with emergency services APIs
8. VR/XR guidance previews

## Version Information

- **Backend API**: v3.0
- **Frontend Web**: v1.0 (integrated)
- **Frontend Mobile**: v1.0 (integrated)
- **Node.js**: 16+
- **React Native Expo**: Latest
- **Vite**: Latest

## Files Modified/Created

### New Files
- `/frontend/mobile/services/api.js`
- `/frontend/src/services/api.js`
- `/frontend/.env.example`
- `/frontend/mobile/.env.example`
- `/INTEGRATION_GUIDE.md`
- `INTEGRATION_CHANGES.md` (this file)

### Modified Files
- `/frontend/mobile/screens/HomeScreen.js`
- `/frontend/mobile/screens/ARViewScreen.js`
- `/frontend/mobile/components/GuidancePanel.js`
- `/frontend/mobile/components/EmergencyButton.js`
- `/frontend/src/pages/HomeRefined.jsx`
- `/frontend/src/pages/EmergencyAlert.jsx`

## Next Steps

1. **Implement web camera capture** in ARCameraInterface
2. **Add real-time live video stream** analysis
3. **Implement voice guidance** in guidance components
4. **Add persistent data** to database
5. **Deploy to production** (Render backend, Vercel web, EAS mobile)
