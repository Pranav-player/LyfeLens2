import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import TopAppBar from '../components/TopAppBar';
import BottomNavBar from '../components/BottomNavBar';
import apiService from '../services/api';

export default function HomeRefined() {
  const navigate = useNavigate();
  const [sessionId, setSessionId] = useState(null);
  const [sessionLoading, setSessionLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Initialize session on page load
    const initializeSession = async () => {
      try {
        setSessionLoading(true);
        const newSessionId = await apiService.startSession();
        setSessionId(newSessionId);
        // Store in sessionStorage for use across pages
        sessionStorage.setItem('lyfelens_sessionId', newSessionId);
        console.log('Session started:', newSessionId);
      } catch (err) {
        console.error('Failed to start session:', err);
        setError('Could not connect to backend server');
        // Fallback for offline mode
        const fallbackId = `fallback_${Date.now()}`;
        setSessionId(fallbackId);
        sessionStorage.setItem('lyfelens_sessionId', fallbackId);
      } finally {
        setSessionLoading(false);
      }
    };

    initializeSession();
  }, []);

  const handleEmergencyClick = (e) => {
    if (sessionId) {
      navigate('/emergency-alert', { state: { sessionId } });
    } else {
      e.preventDefault();
      alert('Session not initialized. Please refresh the page.');
    }
  };

  const handleCameraClick = () => {
    if (sessionId) {
      navigate('/ar-camera', { state: { sessionId } });
    } else {
      alert('Session not initialized. Please refresh the page.');
    }
  };

  return (
    <>
      <TopAppBar />
      <main className="relative flex-grow flex flex-col pt-24 pb-36 bg-launch-gradient overflow-hidden px-6 min-h-screen">
        {/* Error Banner */}
        {error && (
          <div className="mb-4 p-4 bg-red-500/20 border border-red-500/40 rounded-2xl">
            <p className="text-red-200 font-body text-sm">{error}</p>
          </div>
        )}

        {/* Loading Indicator */}
        {sessionLoading && (
          <div className="mb-4 p-4 bg-yellow-500/20 border border-yellow-500/40 rounded-2xl">
            <p className="text-yellow-200 font-body text-sm">Initializing session...</p>
          </div>
        )}

        {/* Hero Section */}
        <section className="mt-4 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary">System Ready</span>
          </div>
          <div className="space-y-1">
            <h1 className="font-headline font-extrabold text-7xl leading-[0.85] tracking-tighter text-on-surface">
              LyeLens<br />
              <span className="text-on-surface/40">Vision</span>
            </h1>
            <p className="font-body text-on-surface-variant max-w-[280px] text-lg leading-snug pt-4">
              Augmented Intelligence for critical medical intervention.
            </p>
          </div>
        </section>

        {/* Dynamic Visualization Area */}
        <section className="relative flex-grow flex items-center justify-center my-12">
          {/* Abstract Radar UI */}
          <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
            <div className="w-72 h-72 border border-primary rounded-full animate-[pulse_4s_infinite]"></div>
            <div className="absolute w-56 h-56 border border-primary/40 rounded-full"></div>
            <div className="absolute w-40 h-40 border border-primary/20 rounded-full"></div>
          </div>
          
          {/* Contextual Card */}
          <div className="glass-panel p-6 rounded-3xl border border-white/10 w-full max-w-sm shadow-2xl relative z-10">
            <div className="flex justify-between items-start mb-10">
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-[0.15em] text-on-surface-variant mb-1 opacity-70">Current Status</span>
                <h3 className="text-xl font-bold font-headline text-on-surface">Session {sessionLoading ? 'Initializing...' : 'Active'}</h3>
              </div>
              <div className={`rounded-full p-1.5 ${sessionLoading ? 'bg-yellow-500/20' : 'bg-secondary/20'}`}>
                <span className="material-symbols-outlined text-xl block" data-icon={sessionLoading ? 'hourglass_top' : 'check_circle'}>
                  {sessionLoading ? 'hourglass_top' : 'check_circle'}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-surface-container-lowest/40 border border-white/5 p-4 rounded-2xl">
                <span className="block text-[10px] font-bold uppercase text-on-surface-variant mb-2 opacity-60">GPS</span>
                <span className="text-sm font-semibold text-on-surface">Active Lock</span>
              </div>
              <div className="bg-surface-container-lowest/40 border border-white/5 p-4 rounded-2xl">
                <span className="block text-[10px] font-bold uppercase text-on-surface-variant mb-2 opacity-60">Network</span>
                <span className="text-sm font-semibold text-on-surface">Connected</span>
              </div>
            </div>
          </div>
        </section>

        {/* Primary Action Cluster */}
        <section className="flex flex-col gap-4 max-w-sm mx-auto w-full z-10">
          <button 
            onClick={handleEmergencyClick}
            disabled={sessionLoading}
            className="group w-full h-24 bg-primary-container text-on-primary-container rounded-3xl flex items-center justify-between px-8 transition-all hover:brightness-105 active:scale-[0.98] shadow-xl shadow-primary/10 text-left disabled:opacity-50"
          >
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-[0.2em] opacity-70 mb-1">Action Center</span>
              <span className="text-2xl font-extrabold font-headline">Start Emergency</span>
            </div>
            <span className="material-symbols-outlined text-4xl group-hover:scale-110 transition-transform" data-icon="medical_services">medical_services</span>
          </button>
          <button
            onClick={handleCameraClick}
            disabled={sessionLoading}
            className="group w-full h-20 bg-surface-container-highest/40 border border-white/5 text-on-surface-variant rounded-3xl flex items-center justify-between px-8 transition-all hover:bg-surface-container-highest/60 active:scale-[0.98] disabled:opacity-50"
          >
            <span className="text-lg font-bold font-headline">Start Analysis</span>
            <span className="material-symbols-outlined text-2xl group-hover:translate-x-1 transition-transform" data-icon="camera" style={{ fontVariationSettings: "'FILL' 1" }}>photo_camera</span>
          </button>
          <Link to="/quick-onboarding" className="group w-full h-20 bg-surface-container-highest/40 border border-white/5 text-secondary rounded-3xl flex items-center justify-between px-8 transition-all hover:bg-surface-container-highest/60 active:scale-[0.98]">
            <span className="text-lg font-bold font-headline">Practice Mode</span>
            <span className="material-symbols-outlined text-2xl group-hover:translate-x-1 transition-transform" data-icon="school">school</span>
          </Link>
        </section>

        {/* Decorative background elements */}
        <div className="fixed top-1/4 -right-20 w-80 h-80 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="fixed bottom-1/4 -left-20 w-96 h-96 bg-secondary/5 rounded-full blur-[120px] pointer-events-none"></div>
      </main>
      <BottomNavBar />
    </>
  );
}
