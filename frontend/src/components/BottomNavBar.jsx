import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function BottomNavBar() {
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname;

  const handleCameraClick = (e) => {
    const sessionId = sessionStorage.getItem('lyfelens_sessionId');
    if (sessionId) {
      navigate('/ar-camera', { state: { sessionId } });
      e.preventDefault();
    }
  };

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pt-4 pb-8 bg-surface/90 backdrop-blur-2xl border-t border-white/5 rounded-t-[2.5rem] shadow-2xl">
      <Link to="/step-guidance" className={`flex flex-col items-center justify-center ${path === '/step-guidance' ? 'bg-primary text-on-primary-fixed shadow-primary/20 shadow-lg' : 'text-on-surface-variant/70 hover:text-on-surface'} p-3 flex-1 tap-highlight-none transition-all rounded-2xl`}>
        <span className="material-symbols-outlined mb-1.5 text-[26px]" data-icon="front_hand" style={{ fontVariationSettings: path === '/step-guidance' ? "'FILL' 1" : "'FILL' 0" }}>front_hand</span>
        <span className="font-body text-[10px] font-bold uppercase tracking-widest">Guidance</span>
      </Link>
      <Link to="/emergency-alert" className={`flex flex-col items-center justify-center ${path === '/emergency-alert' ? 'bg-primary text-on-primary-fixed shadow-primary/20 shadow-lg' : 'text-on-surface-variant/70 hover:text-on-surface'} p-3 flex-1 tap-highlight-none transition-all rounded-2xl`}>
        <span className="material-symbols-outlined mb-1.5 text-[26px]" data-icon="phone_in_talk" style={{ fontVariationSettings: path === '/emergency-alert' ? "'FILL' 1" : "'FILL' 0" }}>phone_in_talk</span>
        <span className="font-body text-[10px] font-bold uppercase tracking-widest">Call Help</span>
      </Link>
      <button
        onClick={handleCameraClick}
        className={`flex flex-col items-center justify-center ${path === '/ar-camera' ? 'bg-primary text-on-primary-fixed shadow-primary/20 shadow-lg' : 'bg-surface-container-highest text-on-surface'} rounded-2xl p-3 flex-1 tap-highlight-none transition-all border-0 cursor-pointer`}
      >
        <span className="material-symbols-outlined mb-1 text-[26px]" data-icon="query_stats" style={{ fontVariationSettings: "'FILL' 1" }}>query_stats</span>
        <span className="font-body text-[10px] font-bold uppercase tracking-widest">Analysis</span>
      </button>
    </nav>
  );
}
