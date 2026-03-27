import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import TopAppBar from '../components/TopAppBar';
import BottomNavBar from '../components/BottomNavBar';
import apiService from '../services/api';

export default function EmergencyAlert() {
  const location = useLocation();
  const [sessionId, setSessionId] = useState(null);
  const [location_coords, setLocationCoords] = useState(null);
  const [alertTriggered, setAlertTriggered] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(5);

  useEffect(() => {
    // Get session ID from navigation state or sessionStorage
    const sid = location.state?.sessionId || sessionStorage.getItem('lyfelens_sessionId');
    setSessionId(sid);

    // Get current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocationCoords({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          setLocationCoords({ lat: 0, lng: 0 });
        }
      );
    }

    // Start countdown
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          triggerAlert();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const triggerAlert = async () => {
    if (isLoading || alertTriggered || !sessionId) return;

    setIsLoading(true);
    try {
      const result = await apiService.triggerEmergencyAlert(
        sessionId,
        'CARDIAC_ARREST',
        location_coords?.lat || 0,
        location_coords?.lng || 0,
        'Emergency triggered from LyeLens Web App'
      );
      setAlertTriggered(true);
      console.log('Emergency alert triggered:', result);
    } catch (error) {
      console.error('Error triggering emergency alert:', error);
      alert('Failed to record emergency. Please call 112 immediately.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-surface/60 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[#acc7ff]">sensors</span>
          <span className="font-headline font-black tracking-widest text-[#acc7ff] uppercase text-lg">LyeLens AI</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full hover:bg-[#acc7ff]/10 active:scale-95 transition-transform">
            <span className="material-symbols-outlined text-[#ffb4ac]">emergency</span>
          </button>
        </div>
      </nav>

      <main className="relative h-screen w-full flex flex-col pt-20 pb-36 overflow-y-auto px-6">
        {/* Emergency Header Section */}
        <section className="mt-4 mb-8 text-center">
          <h1 className="font-headline font-extrabold text-[2.25rem] leading-tight text-on-surface tracking-tight mx-auto max-w-[90%]">
            Calling Emergency Services (112)
          </h1>
          <p className="font-body text-on-surface-variant mt-4 text-base max-w-[85%] mx-auto">
            Dispatching help to your current location. AI guidance is active.
          </p>
        </section>

        {/* Bento Grid Layout for Emergency Data */}
        <div className="flex flex-col gap-4 flex-grow">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-surface-container-low aspect-square w-full max-h-[400px] group mx-auto">
            <img className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale-[0.5] contrast-125" alt="Modern dark mode satellite map view with emergency marker" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVqHAXPfN7N_CJk1aL9WJDdvgyYoA2Y0MtIODOBdTg7zcxF5bOmLtQLiOratEcP3V1RwSei9ODHUbDkrfmDVUC47Hq465ca6FnpNgCObxvjR7JOHF-RlAbPd-T5K_9pROdVB2l0mkZV4JgK5ieEObBM1Ouev6rcZRvDwM2R1MIbVCtsho_-OSnZ8xQAaqrY6Ux5FI-fzGAnz624DLRyNM_i5zAFTsw2368euIROsrrT5EtDEZkZDmcyNZ4h_6jynhnZX3z9gd4iiQ" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
            
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center">
              <div className="bg-surface-container-highest/90 backdrop-blur-md p-4 rounded-2xl flex-grow mr-4">
                <span className="font-label text-[10px] text-primary uppercase tracking-[0.15em] block mb-1">Your Coordinates</span>
                <span className="font-headline font-bold text-on-surface text-sm">
                  {location_coords 
                    ? `${location_coords.lat.toFixed(4)}° N, ${location_coords.lng.toFixed(4)}° W`
                    : 'Getting location...'}
                </span>
              </div>
              <div className="h-12 w-12 rounded-full bg-tertiary flex items-center justify-center shadow-lg animate-pulse shrink-0">
                <span className="material-symbols-outlined text-on-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>my_location</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="bg-surface-container-high rounded-[2rem] p-6 flex items-center gap-6">
              <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                <svg className="absolute inset-0 transform -rotate-90" viewBox="0 0 100 100">
                  <circle className="text-surface-container-highest" cx="50" cy="50" fill="transparent" r="45" stroke="currentColor" strokeWidth="8"></circle>
                  <circle 
                    className="progress-ring-circle text-tertiary-container" 
                    cx="50" cy="50" 
                    fill="transparent" 
                    r="45" 
                    stroke="currentColor" 
                    strokeLinecap="round" 
                    strokeWidth="8"
                    style={{
                      strokeDasharray: `${(timeLeft / 5) * 282.74}px 282.74px`,
                    }}
                  ></circle>
                </svg>
                <span className="font-headline font-extrabold text-xl text-on-surface">{timeLeft}s</span>
              </div>
              <div>
                <h3 className="font-headline font-bold text-on-surface text-xl leading-none mb-1">
                  {alertTriggered ? 'Emergency Recorded' : 'Connecting...'}
                </h3>
                <p className="font-body text-sm text-on-surface-variant">
                  {alertTriggered ? 'Help is on the way.' : 'Voice line will open automatically.'}
                </p>
              </div>
            </div>

            <div className="bg-tertiary-container/10 border border-tertiary-container/20 rounded-[2rem] p-6 flex items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-tertiary-container/20 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-tertiary-container text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>medical_services</span>
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="font-headline font-bold text-on-surface text-lg leading-none">Vitals Monitored</h4>
                  <span className="bg-tertiary-container text-on-tertiary-container font-label text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Priority 1</span>
                </div>
                <p className="font-body text-on-surface-variant text-sm">Heart rate elevated (112 BPM). Trauma detection active.</p>
              </div>
            </div>
          </div>

          <div className="mt-8 mb-4">
            <Link 
              to="/" 
              onClick={async (e) => {
                if (sessionId) {
                  e.preventDefault();
                  try {
                    await apiService.endSession(sessionId);
                  } catch (error) {
                    console.error('Error ending session:', error);
                  }
                  window.location.href = '/';
                }
              }}
              className="w-full h-20 bg-surface-container-highest rounded-[2rem] flex items-center justify-center gap-4 active:scale-[0.98] transition-all hover:bg-surface-bright group border border-outline-variant/10"
            >
              <span className="material-symbols-outlined text-on-surface-variant group-hover:text-tertiary transition-colors">cancel</span>
              <span className="font-headline font-extrabold text-on-surface text-lg tracking-wide uppercase">Cancel Alert</span>
            </Link>
            <p className="text-center font-label text-[10px] text-on-surface-variant/40 mt-4 uppercase tracking-[0.2em]">
              {alertTriggered ? 'Emergency services have been notified.' : 'Intentional delay active to prevent accidental triggers'}
            </p>
          </div>
        </div>
      </main>

      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[40%] bg-tertiary/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 blur-[120px] rounded-full"></div>
      </div>

      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-4 bg-[#111318]/95 backdrop-blur-xl border-t border-surface-variant/20">
        <Link to="/step-guidance" className="flex flex-col items-center justify-center text-[#e2e2e8] p-2 min-h-[4.5rem] w-full mx-1 rounded-2xl hover:bg-[#acc7ff]/10 transition-all duration-300">
          <span className="material-symbols-outlined text-2xl">front_hand</span>
          <span className="font-body text-[10px] font-medium uppercase tracking-[0.1em] mt-1">Guidance</span>
        </Link>
        <Link to="/emergency-alert" className="flex flex-col items-center justify-center bg-[#acc7ff] text-[#111318] rounded-2xl p-2 min-h-[4.5rem] w-full mx-1 shadow-lg shadow-[#acc7ff]/20 transition-all duration-300">
          <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>phone_in_talk</span>
          <span className="font-body text-[10px] font-bold uppercase tracking-[0.1em] mt-1">Call Help</span>
        </Link>
        <Link to="/ar-camera" className="flex flex-col items-center justify-center text-[#e2e2e8] p-2 min-h-[4.5rem] w-full mx-1 rounded-2xl hover:bg-[#acc7ff]/10 transition-all duration-300">
          <span className="material-symbols-outlined text-2xl">query_stats</span>
          <span className="font-body text-[10px] font-medium uppercase tracking-[0.1em] mt-1">Analysis</span>
        </Link>
      </nav>
    </>
  );
}
