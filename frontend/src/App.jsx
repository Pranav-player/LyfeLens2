import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomeRefined from './pages/HomeRefined';
import QuickOnboarding from './pages/QuickOnboarding';
import EmergencyAlert from './pages/EmergencyAlert';
import StepGuidance from './pages/StepGuidance';
import ARCameraInterface from './pages/ARCameraInterface';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomeRefined />} />
        <Route path="/quick-onboarding" element={<QuickOnboarding />} />
        <Route path="/emergency-alert" element={<EmergencyAlert />} />
        <Route path="/step-guidance" element={<StepGuidance />} />
        <Route path="/ar-camera" element={<ARCameraInterface />} />
      </Routes>
    </Router>
  );
}

export default App;
