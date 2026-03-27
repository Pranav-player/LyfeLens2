import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import apiService from '../services/api.js';
import { inferSceneTypeFromCanvas } from '../services/mlService.js';

export default function ARCameraInterface() {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [location, setLocation] = useState({ latitude: 0, longitude: 0 });
  const location_state = useLocation().state || {};

  useEffect(() => {
    // Get session ID from navigation state
    if (location_state?.sessionId) {
      setSessionId(location_state.sessionId);
    }

    // Ensure we have a session even on direct page load.
    // (Previously we only accepted a sessionId via navigation state.)
    const initSession = async () => {
      try {
        const sid = await apiService.startSession();
        setSessionId(sid);
      } catch (e) {
        console.warn('Failed to start session (will fallback):', e);
        setSessionId(`fallback_${Date.now()}`);
      }
    };

    if (!location_state?.sessionId) {
      initSession();
    }

    // Request geolocation
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          });
        },
        (err) => console.warn('Geolocation error:', err)
      );
    }

    // Start webcam
    startWebcam();

    return () => {
      if (streamRef.current) streamRef.current.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const ensureSessionId = async () => {
    if (sessionId) return sessionId;
    try {
      const sid = await apiService.startSession();
      setSessionId(sid);
      return sid;
    } catch (e) {
      console.warn('Failed to start session (will fallback):', e);
      const fallback = `fallback_${Date.now()}`;
      setSessionId(fallback);
      return fallback;
    }
  };

  const startWebcam = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        streamRef.current = mediaStream;
        setStream(mediaStream);
      }
    } catch (err) {
      console.error('Error accessing webcam:', err);
      alert('Unable to access webcam. Please check permissions.');
    }
  };

  const captureAndAnalyze = async () => {
    if (!videoRef.current || !canvasRef.current) {
      alert('Camera not ready');
      return;
    }

    // Video can be visible but metadata not loaded yet (videoWidth/videoHeight = 0)
    if (!cameraActive || videoRef.current.videoWidth === 0 || videoRef.current.videoHeight === 0) {
      alert('Camera is still starting. Please try again in a moment.');
      return;
    }

    try {
      setAnalyzing(true);

      const sid = await ensureSessionId();

      // Draw video frame to canvas
      const context = canvasRef.current.getContext('2d');
      canvasRef.current.width = videoRef.current.videoWidth;
      canvasRef.current.height = videoRef.current.videoHeight;
      context.drawImage(videoRef.current, 0, 0);

      // Convert canvas to base64
      const imageBase64 = canvasRef.current.toDataURL('image/jpeg').split(',')[1];

      // Run local ML first to guess the scenario.
      const { sceneType } = await inferSceneTypeFromCanvas(canvasRef.current);

      // Send to backend for analysis
      const result = await apiService.analyzeScene(
        sid,
        sceneType || '',
        sceneType ? null : imageBase64,
        '',
        location.latitude,
        location.longitude
      );

      setAnalysisResult(result);
      console.log('Analysis result:', result);
    } catch (error) {
      console.error('Error analyzing scene:', error);
      alert('Analysis failed: ' + error.message);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleEmergency = async () => {
    try {
      const sid = await ensureSessionId();
      const result = await apiService.triggerEmergencyAlert(
        sid,
        analysisResult?.condition_code || 'EMERGENCY',
        location.latitude,
        location.longitude,
        'Emergency triggered from LyfeLens Web AR'
      );
      alert('Emergency recorded: ' + result.message);
    } catch (error) {
      console.error('Error triggering emergency:', error);
      alert('Failed to record emergency');
    }
  };

  const getOverlayColor = () => {
    if (!analysisResult) return '#acc7ff';
    const condition = analysisResult.condition_code;
    
    const colors = {
      'CARDIAC_ARREST': '#00FF88',
      'BLEEDING': '#FF4444',
      'FRACTURE': '#FF6B6B',
      'BURNS': '#FF8C00',
      'UNCONSCIOUS_BREATHING': '#FFD700',
      'STROKE': '#FF69B4',
    };
    return colors[condition] || '#acc7ff';
  };

  const overlayColor = getOverlayColor();

  return (
    <div className="bg-background text-on-surface font-body overflow-hidden relative">
      {/* Hidden Canvas for Image Capture */}
      <canvas ref={canvasRef} style={{ display: 'none' }} />

      {/* Video Feed Background */}
      <div className="fixed inset-0 z-0 bg-black">
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 z-10"></div>
        <video
          ref={videoRef}
          autoPlay
          playsInline
          onLoadedMetadata={() => setCameraActive(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'scaleX(-1)',
          }}
        />
      </div>

      {/* Top HUD - Status and Controls */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 h-20 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-3 bg-black/30 backdrop-blur-xl px-4 py-2 rounded-full border border-white/10">
          <span className="material-symbols-outlined text-[#acc7ff] text-xl animate-pulse" data-icon="sensors">sensors</span>
          <span className="font-headline font-bold text-sm tracking-wide text-[#e2e2e8]">
            {analyzing ? 'ANALYZING...' : analysisResult ? analysisResult.condition_code : 'READY'}
          </span>
          {analyzing && (
            <div className="flex gap-1 ml-1 items-center">
              <div className="w-1 h-3 bg-primary rounded-full animate-[bounce_1s_infinite_0ms]"></div>
              <div className="w-1 h-4 bg-primary rounded-full animate-[bounce_1s_infinite_200ms]"></div>
              <div className="w-1 h-2 bg-primary/40 rounded-full animate-[bounce_1s_infinite_400ms]"></div>
            </div>
          )}
        </div>
        <button
          onClick={handleEmergency}
          className="p-3 bg-white/10 backdrop-blur-md rounded-full border border-white/10 transition-transform active:scale-90 hover:bg-white/20"
        >
          <span className="material-symbols-outlined text-[#ff6b6b]" data-icon="emergency">emergency</span>
        </button>
      </header>

      {/* Main AR View */}
      <main className="relative z-20 h-[calc(100vh-140px)] w-full flex flex-col items-center justify-center p-6">
        {/* Bounce Animation */}
        <div className="absolute top-10 animate-bounce text-primary/80">
          <span className="material-symbols-outlined text-6xl" style={{ fontVariationSettings: "'FILL' 0, 'wght' 100" }}>keyboard_double_arrow_down</span>
        </div>

        {/* AR Reticle and Analysis Box */}
        <div className="relative w-full max-w-xs aspect-square flex items-center justify-center">
          <div className="absolute inset-0 safe-zone-depth rounded-full scale-150 blur-2xl opacity-40"></div>
          
          {/* Reticle Frame */}
          <div className="absolute inset-0 border-2 border-primary/20 rounded-[2.5rem] opacity-80">
            <div className="absolute -top-1 -left-1 w-12 h-12 border-t-[3px] border-l-[3px] border-primary shadow-[0_0_15px_rgba(172,199,255,0.5)] rounded-tl-xl"></div>
            <div className="absolute -top-1 -right-1 w-12 h-12 border-t-[3px] border-r-[3px] border-primary shadow-[0_0_15px_rgba(172,199,255,0.5)] rounded-tr-xl"></div>
            <div className="absolute -bottom-1 -left-1 w-12 h-12 border-b-[3px] border-l-[3px] border-primary shadow-[0_0_15px_rgba(172,199,255,0.5)] rounded-bl-xl"></div>
            <div className="absolute -bottom-1 -right-1 w-12 h-12 border-b-[3px] border-r-[3px] border-primary shadow-[0_0_15px_rgba(172,199,255,0.5)] rounded-br-xl"></div>
          </div>

          {/* Analysis Result Display */}
          {analysisResult && (
            <div className="absolute inset-0 flex flex-col items-center justify-center z-30">
              <div className="text-center">
                <div className="text-8xl mb-4" style={{ color: overlayColor }}>
                  {analysisResult.condition_code === 'CARDIAC_ARREST' && '❤️'}
                  {analysisResult.condition_code === 'BLEEDING' && '🩸'}
                  {analysisResult.condition_code === 'FRACTURE' && '🦴'}
                  {analysisResult.condition_code === 'BURNS' && '🔥'}
                  {analysisResult.condition_code === 'UNCONSCIOUS_BREATHING' && '😴'}
                  {!['CARDIAC_ARREST', 'BLEEDING', 'FRACTURE', 'BURNS', 'UNCONSCIOUS_BREATHING'].includes(analysisResult.condition_code) && '⚠️'}
                </div>
                <h3 style={{ color: overlayColor }} className="font-bold text-xl mb-2 drop-shadow-lg">
                  {analysisResult.condition}
                </h3>
                <p className="text-sm opacity-90">
                  Confidence: {analysisResult.confidence}%
                </p>
              </div>
            </div>
          )}

          {/* Center Icon - Hand Gesture Guide */}
          {!analysisResult && (
            <div className="relative flex items-center justify-center z-30">
              <span className="material-symbols-outlined text-[12rem] text-primary/80 mix-blend-screen hand-pulse" style={{ fontVariationSettings: "'wght' 100, 'opsz' 48" }}>hand_gesture</span>
              <div className="ar-scan-line"></div>
            </div>
          )}

          {/* Alignment Crosshair */}
          <div className="absolute w-full h-px bg-primary/20"></div>
          <div className="absolute h-full w-px bg-primary/20"></div>
        </div>
      </main>

      {/* Bottom Instruction Panel */}
      <section className="fixed bottom-[112px] left-0 w-full z-40 px-5">
        <div className="liquid-glass-ar rounded-[2.5rem] p-6 border border-white/20">
          {analysisResult ? (
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex-1">
                  <p className="text-primary font-label text-[11px] uppercase tracking-[0.3em] font-extrabold mb-1 opacity-90">
                    {analysisResult.condition_code === 'CARDIAC_ARREST' ? 'CPR REQUIRED' : 'TREATMENT GUIDE'}
                  </p>
                  <h3 className="font-headline font-extrabold text-lg text-on-surface">{analysisResult.instruction}</h3>
                </div>
              </div>
              <div className="space-y-2 text-sm text-on-surface/80">
                {analysisResult.steps?.slice(0, 2).map((step, idx) => (
                  <p key={idx} className="flex gap-2">
                    <span className="font-bold">{idx + 1}.</span>
                    <span>{step}</span>
                  </p>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-5">
                <div className="relative">
                  <div className="bg-primary/25 w-16 h-16 rounded-2xl flex items-center justify-center border border-primary/30 shadow-inner">
                    <span className="material-symbols-outlined text-primary text-3xl" data-icon="camera" style={{ fontVariationSettings: "'FILL' 1" }}>photo_camera</span>
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full border-2 border-[#1a1c20] shadow-[0_0_8px_rgba(172,199,255,0.8)]"></div>
                </div>
                <div className="flex-1">
                  <p className="text-primary font-label text-[11px] uppercase tracking-[0.3em] font-extrabold mb-1 opacity-90">READY TO ANALYZE</p>
                  <h2 className="font-headline font-extrabold text-[1.75rem] text-on-surface leading-tight drop-shadow-sm">Position camera on patient</h2>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex items-center justify-around px-4 pb-8 pt-4 liquid-glass-ar rounded-t-[2.5rem] border-t border-white/20">
        <button
          onClick={captureAndAnalyze}
          disabled={analyzing || !cameraActive}
          className="flex flex-col items-center justify-center gap-1.5 bg-primary text-on-primary-fixed rounded-[1.5rem] h-20 w-1/3 mx-1 shadow-lg shadow-primary/20 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed font-light"
        >
          <span className="material-symbols-outlined text-2xl" data-icon="photo_camera" style={{ fontVariationSettings: "'FILL' 1, 'wght' 100" }}>photo_camera</span>
          <span className="font-headline text-[10px] font-black uppercase tracking-[0.15em]">Capture</span>
        </button>
        <Link to="/step-guidance" className="flex flex-col items-center justify-center gap-1.5 text-on-surface/70 h-20 w-1/3 mx-1 active:bg-white/5 rounded-[1.5rem] transition-all font-light hover:text-on-surface">
          <span className="material-symbols-outlined text-2xl" data-icon="front_hand">front_hand</span>
          <span className="font-headline text-[10px] font-black uppercase tracking-[0.15em]">Guidance</span>
        </Link>
        <Link to="/" className="flex flex-col items-center justify-center gap-1.5 text-on-surface/70 h-20 w-1/3 mx-1 active:bg-white/5 rounded-[1.5rem] transition-all font-light hover:text-on-surface">
          <span className="material-symbols-outlined text-2xl" data-icon="home">home</span>
          <span className="font-headline text-[10px] font-black uppercase tracking-[0.15em]">Home</span>
        </Link>
      </nav>
    </div>
  );
}
