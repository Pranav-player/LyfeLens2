# 🚀 LyeLens Camera Integration - Quick Start

## Prerequisites

### Backend
```bash
cd backend/lyfelens-mobile/lyfeLens-backend
npm install                    # Install all dependencies
```

Ensure `.env` file has:
```
GEMINI_KEY=your_gemini_api_key
PORT=3000
```

### Start Backend
```bash
npm start
# Server should run on http://localhost:3000
```

---

## 📱 Mobile Setup

### Install New Dependencies

The overlay components use `react-native-svg`, `react-native-reanimated`, and `expo-speech`. Install them:

```bash
cd frontend/mobile
npm install react-native-svg react-native-reanimated expo-speech expo-location
```

### Configure Environment

Create `.env` file in `frontend/mobile/`:
```
REACT_APP_API_URL=http://localhost:3000
# For physical device (replace with your machine IP):
# REACT_APP_API_URL=http://192.168.1.100:3000
```

### Run Mobile App

**Option 1: Simulator**
```bash
npm start
# Press 's' for iOS or 'a' for Android
```

**Option 2: Physical Device**
```bash
npm start
# Scan QR code with Expo Go app
```

### Test Mobile Camera Integration

1. Open app → HomeScreen
2. Click "Start Analysis" (camera button)
3. Allow camera permission
4. Capture an image
5. Wait for backend analysis
6. Watch overlay appear with guidance
7. Try emergency button

---

## 🌐 Web Setup

### Install Dependencies

No new dependencies needed - uses built-in HTML5 APIs!

### Configure Environment

Create `.env.local` file in `frontend/`:
```
VITE_API_URL=http://localhost:3000
```

### Run Web App

```bash
cd frontend
npm install
npm run dev
# Visit http://localhost:5173
```

### Test Web Camera Integration

1. Visit http://localhost:5173
2. Click "Start Analysis" button
3. Allow camera permission in browser
4. Position webcam on a scene
5. Click "Capture" button
6. See analysis results with emoji + condition
7. Test emergency alert button

---

## 🧪 Testing Scenarios

### Test CPR Response
1. Show a person's chest to camera
2. System should detect: "Cardiac Arrest"
3. CPR overlay appears with chest position guide
4. Mobile: Hear "Place both hands..." via text-to-speech

### Test Bleeding
1. Show an arm or leg
2. System detects: "Severe Bleeding"
3. Red zone appears at injury location
4. Pressure arrow indicators show

### Test Other Conditions
Try different scenarios:
- **Fracture**: Show an arm in odd position
- **Burns**: Show any red/burned area
- **Unconscious**: Show prone person

---

## 🔍 Debugging

### Issue: Camera shows black screen (mobile)
```bash
# Check camera permissions
# iOS: Settings → YourApp → Camera → Allow
# Android: Settings → Apps → YourApp → Permissions → Camera
```

### Issue: "Camera not accessible" (web)
```bash
# Make sure browser allows camera
# Check browser console for errors
# Some browsers require HTTPS for camera access (except localhost)
```

### Issue: Analysis returns "unknown condition"
```bash
# Backend must be running
# Check GEMINI_KEY is set correctly
# Look at backend logs: cd backend/... && npm start
# Verify API URL in .env files
```

### Issue: No session ID found
```bash
# Mobile: Make sure HomeScreen ran first to create session
# Web: Check sessionStorage in DevTools (F12)
# Refresh page to reinitialize session
```

### Check Session Status
**Web Browser Console:**
```javascript
// Check if sessionId saved
console.log(sessionStorage.getItem('lyfelens_sessionId'))
```

**Backend Logs:**
```bash
# Look for: "Session started: session_xxx"
# Check: "Analysis successful" or failures
```

---

## 📊 API Testing

### Manual API Test (using curl)

1. **Start a session:**
```bash
curl -X POST http://localhost:3000/session/start \
  -H "Content-Type: application/json"
```

Response:
```json
{ "sessionId": "session_abc123..." }
```

2. **Analyze a scene:**
```bash
curl -X POST http://localhost:3000/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "sessionId": "session_abc123",
    "sceneType": "CARDIAC_ARREST",
    "imageBase64": "iVBORw0KGgo...",
    "lat": 28.7041,
    "lng": 77.1025
  }'
```

Response:
```json
{
  "condition_code": "CARDIAC_ARREST",
  "condition": "Cardiac Arrest",
  "confidence": 92,
  "instruction": "Place both hands on chest...",
  "steps": [...],
  "severity": 5
}
```

3. **Trigger emergency:**
```bash
curl -X POST http://localhost:3000/alert \
  -H "Content-Type: application/json" \
  -d '{
    "sessionId": "session_abc123",
    "condition": "CARDIAC_ARREST",
    "lat": 28.7041,
    "lng": 77.1025,
    "message": "Emergency triggered"
  }'
```

---

## 📋 File Locations

### Configuration Files
- Mobile: `frontend/mobile/.env`
- Web: `frontend/.env.local`
- Backend: `backend/lyfelens-mobile/lyfeLens-backend/.env`

### Component Files (NEW)
- `frontend/mobile/components/overlays/CPROverlay.js`
- `frontend/mobile/components/overlays/BleedingOverlay.js`
- `frontend/mobile/components/overlays/FractureOverlay.js`
- `frontend/mobile/components/overlays/BurnsOverlay.js`
- `frontend/mobile/components/overlays/RecoveryOverlay.js`
- `frontend/mobile/components/overlays/OverlayManager.js`

### Updated Files
- `frontend/mobile/screens/ARViewScreen.js` ✏️
- `frontend/src/pages/ARCameraInterface.jsx` ✏️
- `frontend/src/pages/HomeRefined.jsx` ✏️
- `frontend/src/components/BottomNavBar.jsx` ✏️

---

## ✅ Complete Checklist

- [ ] Backend installed and running on :3000
- [ ] GEMINI_KEY set in backend .env
- [ ] Mobile dependencies installed (svg, reanimated, speech)
- [ ] Mobile .env configured with API URL
- [ ] Web .env.local configured with API URL
- [ ] Mobile app starts without errors
- [ ] Web app starts on localhost:5173
- [ ] Mobile camera permission granted
- [ ] Web camera permission granted
- [ ] Image capture works on both platforms
- [ ] Backend analysis returns results
- [ ] Overlay appears on mobile
- [ ] Analysis display works on web
- [ ] Emergency buttons functional

---

## 🎥 Live Testing

### Mobile Testing Flow
```
HomeScreen 
  ↓ (click "Start Analysis")
→ ARViewScreen (camera active)
  ↓ (allow camera permission)
→ Camera feeds live from device
  ↓ (capture image)
→ Backend analyzes
  ↓
→ OverlayManager displays guide
  ↓
→ Text-to-speech guidance plays
```

### Web Testing Flow
```
HomeRefined
  ↓ (click "Start Analysis")
→ ARCameraInterface (webcam active)
  ↓ (allow browser camera)
→ Video feeds in real-time
  ↓ (click "Capture")
→ Canvas captures frame
  ↓
→ Backend analyzes
  ↓
→ Result displayed with emoji
```

---

## 🆘 Support

For issues:
1. Check browser console (F12) for errors
2. Check terminal where backend runs for API errors
3. Verify all `.env` files are configured
4. Ensure backend is running: `curl http://localhost:3000`
5. Check mobile logs: `expo logs`

---

## 📞 Quick Commands Reference

```bash
# Backend
cd backend/lyfelens-mobile/lyfeLens-backend && npm start

# Mobile (iOS)
cd frontend/mobile && npm start  # then press 'i'

# Mobile (Android)
cd frontend/mobile && npm start  # then press 'a'

# Web
cd frontend && npm run dev

# Check backend health
curl http://localhost:3000/health
```

---

**Last Updated:** March 27, 2026  
**Status:** ✅ Ready for Testing
