# 📦 Dependencies Required for Camera Integration

## Mobile App Dependencies

The mobile camera overlay system requires these additional packages:

### Installation Command
```bash
cd frontend/mobile
npm install react-native-svg react-native-reanimated expo-speech expo-location
```

### What Each Package Does

| Package | Purpose | Why Needed |
|---------|---------|-----------|
| `react-native-svg` | SVG rendering in React Native | Overlay graphics (circles, paths, ellipses) |
| `react-native-reanimated` | Smooth GPU-accelerated animations | Pulsing CPR indicators, smooth transitions |
| `expo-speech` | Text-to-speech for guidance | Audio instructions during medical procedures |
| `expo-location` | GPS location services | Capture geolocation for emergency alerts |

### Package Versions
Add to `frontend/mobile/package.json`:
```json
{
  "dependencies": {
    "react-native-svg": "^14.0.0",
    "react-native-reanimated": "^3.8.0",
    "expo-speech": "^10.5.0",
    "expo-location": "^16.4.0"
  }
}
```

---

## Web App Dependencies

Good news! Web camera integration uses built-in browser APIs:
- ✅ `getUserMedia` - Built-in (no install needed)
- ✅ `Canvas API` - Built-in (no install needed)
- ✅ `Geolocation API` - Built-in (no install needed)

**No additional packages required for web!**

---

## Backend Dependencies

Backend already has all needed packages. Just verify these are present:

```json
{
  "@google/generative-ai": "^0.5.0",
  "express": "^4.18.2",
  "firebase-admin": "^13.0.0",
  "dotenv": "^16.0.3"
}
```

Install if missing:
```bash
cd backend/lyfelens-mobile/lyfeLens-backend
npm install
```

---

## Environment Variables

Create these files:

### `backend/lyfelens-mobile/lyfeLens-backend/.env`
```env
GEMINI_KEY=your_google_generative_ai_key
PORT=3000
```

### `frontend/mobile/.env`
```env
REACT_APP_API_URL=http://localhost:3000
# For physical device:
# REACT_APP_API_URL=http://YOUR_IP:3000
```

### `frontend/.env.local`
```env
VITE_API_URL=http://localhost:3000
```

---

## Installation Steps

### 1. Install Backend Dependencies
```bash
cd backend/lyfelens-mobile/lyfeLens-backend
npm install
```

### 2. Install Mobile Dependencies
```bash
cd frontend/mobile
npm install react-native-svg react-native-reanimated expo-speech expo-location
# This may take a few minutes due to native module compilation
```

### 3. Web is Ready!
```bash
cd frontend
# No new installs needed - just verify:
npm install
# Re-runs existing dependencies
```

### 4. Verify Installations
```bash
# Check mobile overlays compile
cd frontend/mobile
npm start  # Should show no errors during startup

# Check web loads
cd frontend
npm run dev  # Should start without errors
```

---

## Troubleshooting Installation

### Issue: `react-native-reanimated` installation fails
**Solution:**
```bash
# Clear cache and retry
cd frontend/mobile
rm -rf node_modules package-lock.json
npm install react-native-reanimated
```

### Issue: `expo-speech` not working
**Solution:**
```bash
# Restart expo development server
expo restart  # or run 'r' in the terminal
```

### Issue: Pod installation fails (iOS)
**Solution:**
```bash
cd frontend/mobile/ios
pod install --repo-update
cd ..
npm start  # Then 'i' for iOS
```

### Issue: SVG overlays not rendering
**Solution:**
Verify react-native-svg is installed:
```bash
npm list react-native-svg
# Should show: react-native-svg@14.x.x (or higher)
```

---

## Optional Enhancements

### Web Speech API (Optional)
If you want text-to-speech on web, add:
```bash
cd frontend
npm install react-use-gesture
```

Then use in ARCameraInterface.jsx:
```javascript
const synth = window.speechSynthesis;
const utterance = new SpeechSynthesisUtterance(text);
synth.speak(utterance);
```

### Progressive Web App (Optional)
For app-like experience:
```bash
npm install pwa-asset-generator
```

---

## Verification Checklist

After installing all packages:

```bash
# 1. Mobile SVG rendering works
npm list react-native-svg
# Expected: ✓ react-native-svg@14.x.x

# 2. Mobile animations work
npm list react-native-reanimated
# Expected: ✓ react-native-reanimated@3.x.x

# 3. Mobile speech works
npm list expo-speech
# Expected: ✓ expo-speech@10.x.x

# 4. Mobile location works
npm list expo-location
# Expected: ✓ expo-location@16.x.x

# 5. All packages compiled
npm start
# Look for: "Starting Metro Bundler" (Android) or "Expo DevTools" (iOS)
# No red error boxes should appear
```

---

## Size Impact

These packages add to your bundle:

| Package | Size Impact | Type |
|---------|------------|------|
| `react-native-svg` | ~150KB | JavaScript |
| `react-native-reanimated` | ~80KB | JavaScript + Native |
| `expo-speech` | ~50KB | Native wrapper |
| `expo-location` | ~40KB | Native wrapper |
| **Total** | **~320KB** | **Uncompressed** |

(Actual impact after tree-shaking and gzip: ~100KB)

---

## Post-Installation Setup

### 1. Start Backend
```bash
cd backend/lyfelens-mobile/lyfeLens-backend
npm start
# Wait for: "Server running on port 3000"
```

### 2. Start Mobile (separate terminal)
```bash
cd frontend/mobile
npm start
# Say 'y' when asked about downloading Expo Go
```

### 3. Start Web (separate terminal)
```bash
cd frontend
npm run dev
# Visit http://localhost:5173
```

### 4. Test Integration
- Mobile: Navigate to AR screen, capture image
- Web: Click Analysis button, capture image
- Both should receive backend analysis results

---

## Clean Installation (If Issues Occur)

```bash
# Clean everything
cd frontend/mobile
rm -rf node_modules package-lock.json
cd ../..
cd backend/lyfelens-mobile/lyfeLens-backend
rm -rf node_modules package-lock.json
cd ../../frontend
rm -rf node_modules package-lock.json

# Reinstall all
cd backend/lyfelens-mobile/lyfeLens-backend && npm install
cd ../../frontend/mobile && npm install react-native-svg react-native-reanimated expo-speech expo-location
cd ../frontend && npm install

# Start services
# Terminal 1: Backend
cd backend/lyfelens-mobile/lyfeLens-backend && npm start
# Terminal 2: Mobile
cd frontend/mobile && npm start
# Terminal 3: Web
cd frontend && npm run dev
```

---

**Installation Complete!** ✅

You're now ready to test the camera integration. See QUICK_START.md for testing instructions.
